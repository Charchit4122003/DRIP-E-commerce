const Razorpay = require("razorpay");
const crypto = require("crypto");
const Payment = require("../models/payment.model");
const Order = require("../models/order.model");
const Product = require("../models/product.model");
const Coupon = require("../models/coupon.model");

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Helper: calculate authoritative amount from items
async function calculateAmount(items) {
  if (!Array.isArray(items) || items.length === 0) throw new Error("No items");
  let total = 0;
  for (const it of items) {
    const product = await Product.findById(it.productId).lean();
    if (!product) throw new Error("Product not found");
    const qty = it.quantity && it.quantity > 0 ? it.quantity : 1;
    total += product.price * qty; // assuming product.price already numeric (INR major units)
  }
  return total; // in INR (major)
}

async function applyCoupon(code, subtotal) {
  if (!code) return { discount: 0, applied: null };
  const coupon = await Coupon.findOne({ code });
  if (!coupon) return { discount: 0, applied: null };
  const now = new Date();
  if (coupon.expiresAt && coupon.expiresAt < now)
    return { discount: 0, applied: null };
  if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit)
    return { discount: 0, applied: null };
  let discount = 0;
  if (coupon.type === "percentage") {
    discount = Math.round((subtotal * coupon.value) / 100);
  } else if (coupon.type === "flat") {
    discount = coupon.value;
  }
  if (discount > subtotal) discount = subtotal;
  return { discount, applied: coupon };
}

exports.createOrder = async (req, res) => {
  try {
    const userId = req.user && req.user.id; // assuming auth middleware sets req.user
    if (!userId)
      return res.status(401).json({ success: false, message: "Unauthorized" });

    const { items, couponCode, address } = req.body;
    const subtotal = await calculateAmount(items);

    const { discount, applied } = await applyCoupon(couponCode, subtotal);

    const taxableBase = subtotal - discount;
    const taxAmount = Math.round(taxableBase * 0.18); // 18% GST example
    const shippingAmount = taxableBase > 1000 ? 0 : 80;
    const grand = taxableBase + taxAmount + shippingAmount;

    // Convert to paise for Razorpay
    const amountPaise = grand * 100;

    console.log(
      "[createOrder] user",
      userId,
      "subtotal",
      subtotal,
      "discount",
      discount,
      "grand",
      grand
    );

    const order = await razorpay.orders.create({
      amount: amountPaise,
      currency: "INR",
      notes: { userId: String(userId) },
    });

    const payment = await Payment.create({
      user: userId,
      razorpayOrderId: order.id,
      amount: amountPaise,
      status: "created",
      currency: "INR",
      notes: { coupon: couponCode || null },
    });

    return res.json({
      success: true,
      key: process.env.RAZORPAY_KEY_ID,
      orderId: order.id,
      amount: amountPaise,
      currency: "INR",
      subtotal,
      discount,
      taxAmount,
      shippingAmount,
      grand,
      couponApplied: applied ? { code: applied.code, discount } : null,
      paymentId: payment._id,
      addressEcho: address || null,
    });
  } catch (err) {
    console.error("createOrder error", err);
    return res.status(400).json({ success: false, message: err.message });
  }
};

exports.verifyPayment = async (req, res) => {
  try {
    const userId = req.user && req.user.id;
    if (!userId)
      return res.status(401).json({ success: false, message: "Unauthorized" });

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      address,
      couponCode,
      items,
    } = req.body;
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res
        .status(400)
        .json({ success: false, message: "Missing payment params" });
    }

    // Validate signature
    const hmac = crypto.createHmac("sha256", process.env.RAZORPAY_KEY_SECRET);
    hmac.update(razorpay_order_id + "|" + razorpay_payment_id);
    const expected = hmac.digest("hex");
    if (expected !== razorpay_signature) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid signature" });
    }

    const payment = await Payment.findOne({
      razorpayOrderId: razorpay_order_id,
      user: userId,
    });
    if (!payment)
      return res
        .status(404)
        .json({ success: false, message: "Payment not found" });

    if (payment.status === "paid") {
      // Idempotency: if already processed return existing order
      const existingOrder = await Order.findOne({ payment: payment._id });
      if (existingOrder)
        return res.json({ success: true, orderId: existingOrder._id });
    }

    // Recompute amounts to trust server
    const subtotal = await calculateAmount(items || []);
    const { discount } = await applyCoupon(couponCode, subtotal);
    const taxableBase = subtotal - discount;
    const taxAmount = Math.round(taxableBase * 0.18);
    const shippingAmount = taxableBase > 1000 ? 0 : 80;
    const grand = taxableBase + taxAmount + shippingAmount; // major units
    const amountPaise = grand * 100;

    if (amountPaise !== payment.amount) {
      console.warn(
        "Amount mismatch for payment",
        payment._id,
        amountPaise,
        payment.amount
      );
      return res
        .status(400)
        .json({ success: false, message: "Amount mismatch" });
    }

    payment.status = "paid";
    payment.razorpayPaymentId = razorpay_payment_id;
    payment.razorpaySignature = razorpay_signature;
    await payment.save();

    // Build order items snapshot
    const orderItems = [];
    for (const it of items) {
      const product = await Product.findById(it.productId).lean();
      if (!product) continue;
      const qty = it.quantity && it.quantity > 0 ? it.quantity : 1;
      orderItems.push({
        product: product._id,
        title: product.title,
        price: product.price,
        quantity: qty,
        subtotal: product.price * qty,
      });
    }

    // Normalize discount/shipping/tax to paise for consistency
    const discountPaise = discount * 100;
    const shippingPaise = shippingAmount * 100;
    const taxPaise = taxAmount * 100;

    const order = await Order.create({
      user: userId,
      items: orderItems,
      payment: payment._id,
      coupon: couponCode || null,
      discountAmount: discountPaise,
      shippingAmount: shippingPaise,
      taxAmount: taxPaise,
      totalAmount: amountPaise,
      address: address || {},
      currency: "INR",
      status: "paid",
    });

    return res.json({ success: true, orderId: order._id });
  } catch (err) {
    console.error("verifyPayment error", err);
    return res.status(400).json({ success: false, message: err.message });
  }
};

exports.paymentFailure = async (req, res) => {
  try {
    const userId = req.user && req.user.id;
    const { razorpay_order_id, error } = req.body;
    if (razorpay_order_id) {
      const payment = await Payment.findOne({
        razorpayOrderId: razorpay_order_id,
        user: userId,
      });
      if (payment && payment.status !== "paid") {
        payment.status = "failed";
        payment.error = error || {};
        await payment.save();
      }
    }
    return res.json({ success: true });
  } catch (err) {
    console.error("paymentFailure error", err);
    return res.status(400).json({ success: false, message: err.message });
  }
};
