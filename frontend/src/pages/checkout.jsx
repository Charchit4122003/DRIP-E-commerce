import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, appliedPromo } = useCart();
  const [address, setAddress] = useState({
    firstName: "",
    lastName: "",
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "",
    phone: "",
  });
  const [payment, setPayment] = useState({
    method: "card",
    cardNumber: "",
    nameOnCard: "",
    expiry: "",
    cvc: "",
  });
  const [errors, setErrors] = useState({});
  const [isPlacing, setIsPlacing] = useState(false);
  const [payError, setPayError] = useState("");

  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const discount = appliedPromo ? (subtotal * appliedPromo.discount) / 100 : 0;
  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = (subtotal - discount) * 0.08;
  const total = subtotal - discount + shipping + tax;

  const validate = () => {
    const e = {};
    if (!address.firstName) e.firstName = "First name required";
    if (!address.lastName) e.lastName = "Last name required";
    if (!address.street) e.street = "Street required";
    if (!address.city) e.city = "City required";
    if (!address.zip) e.zip = "ZIP required";
    if (!address.country) e.country = "Country required";
    if (!payment.method) e.method = "Select payment method";
    if (payment.method === "card") {
      if (!payment.cardNumber) e.cardNumber = "Card number required";
      if (!payment.nameOnCard) e.nameOnCard = "Name on card required";
      if (!payment.expiry) e.expiry = "Expiry required";
      if (!payment.cvc) e.cvc = "CVC required";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const loadRazorpay = () => {
    return new Promise((resolve, reject) => {
      if (window.Razorpay) return resolve(true);
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => reject(new Error("Razorpay SDK load failed"));
      document.body.appendChild(script);
    });
  };

  const handlePlaceOrder = async () => {
    setPayError("");
    if (!validate()) return;
    if (cart.length === 0) {
      setPayError("Cart is empty");
      return;
    }
    try {
      setIsPlacing(true);
      // Build items payload for backend
      const itemsPayload = cart.map((p) => ({
        productId: p._id,
        quantity: p.quantity || 1,
      }));

      // Create order on backend
      const createRes = await fetch(
        "http://localhost:5000/api/payments/create-order",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            items: itemsPayload,
            couponCode: appliedPromo?.code,
            address: {
              fullName: address.firstName + " " + address.lastName,
              line1: address.street,
              city: address.city,
              state: address.state,
              postalCode: address.zip,
              country: address.country,
              phone: address.phone,
            },
          }),
        }
      );
      const orderData = await createRes.json();
      if (!orderData.success) {
        setPayError(orderData.message || "Failed to create payment order");
        setIsPlacing(false);
        return;
      }

      await loadRazorpay();

      const rzp = new window.Razorpay({
        key: orderData.key,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "Marketplace Payment",
        description: "Order Payment",
        order_id: orderData.orderId,
        theme: { color: "#ff6a00" },
        handler: async function (resp) {
          try {
            const verifyRes = await fetch(
              "http://localhost:5000/api/payments/verify",
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                  razorpay_order_id: resp.razorpay_order_id,
                  razorpay_payment_id: resp.razorpay_payment_id,
                  razorpay_signature: resp.razorpay_signature,
                  items: itemsPayload,
                  couponCode: appliedPromo?.code,
                  address: {
                    fullName: address.firstName + " " + address.lastName,
                    line1: address.street,
                    city: address.city,
                    state: address.state,
                    postalCode: address.zip,
                    country: address.country,
                    phone: address.phone,
                  },
                }),
              }
            );
            const verifyJson = await verifyRes.json();
            if (verifyJson.success) {
              // Clear cart & navigate
              // TODO: implement cart clearing if not already in context
              navigate("/order-success/" + verifyJson.orderId);
            } else {
              setPayError(verifyJson.message || "Verification failed");
            }
          } catch (e) {
            console.error(e);
            setPayError("Verification error");
          } finally {
            setIsPlacing(false);
          }
        },
      });

      rzp.on("payment.failed", async (failure) => {
        try {
          await fetch("http://localhost:5000/api/payments/failure", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
              razorpay_order_id: failure.error?.metadata?.order_id,
              error: failure.error,
            }),
          });
        } catch (_) {}
        setPayError(failure.error?.description || "Payment failed");
        setIsPlacing(false);
      });

      rzp.open();
    } catch (e) {
      console.error(e);
      setPayError("Unexpected error during payment");
      setIsPlacing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0f10] text-gray-100">
      <Navbar />
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-2xl font-bold text-white mb-4">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-[#141418] p-6 rounded-2xl border border-white/10">
              <h2 className="font-semibold text-white mb-4">
                Shipping Address
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <input
                    placeholder="First name"
                    value={address.firstName}
                    onChange={(e) =>
                      setAddress((a) => ({ ...a, firstName: e.target.value }))
                    }
                    className="w-full p-3 rounded-xl bg-[#1a1b1e] border border-white/10 text-gray-100"
                  />
                  {errors.firstName && (
                    <p className="text-red-400 text-sm mt-1">
                      {errors.firstName}
                    </p>
                  )}
                </div>
                <div>
                  <input
                    placeholder="Last name"
                    value={address.lastName}
                    onChange={(e) =>
                      setAddress((a) => ({ ...a, lastName: e.target.value }))
                    }
                    className="w-full p-3 rounded-xl bg-[#1a1b1e] border border-white/10 text-gray-100"
                  />
                  {errors.lastName && (
                    <p className="text-red-400 text-sm mt-1">
                      {errors.lastName}
                    </p>
                  )}
                </div>
                <div className="md:col-span-2">
                  <input
                    placeholder="Street address"
                    value={address.street}
                    onChange={(e) =>
                      setAddress((a) => ({ ...a, street: e.target.value }))
                    }
                    className="w-full p-3 rounded-xl bg-[#1a1b1e] border border-white/10 text-gray-100"
                  />
                  {errors.street && (
                    <p className="text-red-400 text-sm mt-1">{errors.street}</p>
                  )}
                </div>
                <div>
                  <input
                    placeholder="City"
                    value={address.city}
                    onChange={(e) =>
                      setAddress((a) => ({ ...a, city: e.target.value }))
                    }
                    className="w-full p-3 rounded-xl bg-[#1a1b1e] border border-white/10 text-gray-100"
                  />
                  {errors.city && (
                    <p className="text-red-400 text-sm mt-1">{errors.city}</p>
                  )}
                </div>
                <div>
                  <input
                    placeholder="State"
                    value={address.state}
                    onChange={(e) =>
                      setAddress((a) => ({ ...a, state: e.target.value }))
                    }
                    className="w-full p-3 rounded-xl bg-[#1a1b1e] border border-white/10 text-gray-100"
                  />
                </div>
                <div>
                  <input
                    placeholder="ZIP"
                    value={address.zip}
                    onChange={(e) =>
                      setAddress((a) => ({ ...a, zip: e.target.value }))
                    }
                    className="w-full p-3 rounded-xl bg-[#1a1b1e] border border-white/10 text-gray-100"
                  />
                  {errors.zip && (
                    <p className="text-red-400 text-sm mt-1">{errors.zip}</p>
                  )}
                </div>
                <div>
                  <input
                    placeholder="Country"
                    value={address.country}
                    onChange={(e) =>
                      setAddress((a) => ({ ...a, country: e.target.value }))
                    }
                    className="w-full p-3 rounded-xl bg-[#1a1b1e] border border-white/10 text-gray-100"
                  />
                  {errors.country && (
                    <p className="text-red-400 text-sm mt-1">
                      {errors.country}
                    </p>
                  )}
                </div>
                <div>
                  <input
                    placeholder="Phone"
                    value={address.phone}
                    onChange={(e) =>
                      setAddress((a) => ({ ...a, phone: e.target.value }))
                    }
                    className="w-full p-3 rounded-xl bg-[#1a1b1e] border border-white/10 text-gray-100"
                  />
                </div>
              </div>
            </div>

            <div className="bg-[#141418] p-6 rounded-2xl border border-white/10">
              <h2 className="font-semibold text-white mb-4">Payment</h2>
              <div className="space-y-3">
                <label className="flex items-center gap-3">
                  <input
                    type="radio"
                    checked={payment.method === "card"}
                    onChange={() =>
                      setPayment((p) => ({ ...p, method: "card" }))
                    }
                  />
                  <span className="text-gray-300">Credit / Debit Card</span>
                </label>
                {payment.method === "card" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                    <div className="md:col-span-2">
                      <input
                        placeholder="Card number"
                        value={payment.cardNumber}
                        onChange={(e) =>
                          setPayment((p) => ({
                            ...p,
                            cardNumber: e.target.value,
                          }))
                        }
                        className="w-full p-3 rounded-xl bg-[#1a1b1e] border border-white/10 text-gray-100"
                      />
                      {errors.cardNumber && (
                        <p className="text-red-400 text-sm mt-1">
                          {errors.cardNumber}
                        </p>
                      )}
                    </div>
                    <div>
                      <input
                        placeholder="Name on card"
                        value={payment.nameOnCard}
                        onChange={(e) =>
                          setPayment((p) => ({
                            ...p,
                            nameOnCard: e.target.value,
                          }))
                        }
                        className="w-full p-3 rounded-xl bg-[#1a1b1e] border border-white/10 text-gray-100"
                      />
                      {errors.nameOnCard && (
                        <p className="text-red-400 text-sm mt-1">
                          {errors.nameOnCard}
                        </p>
                      )}
                    </div>
                    <div>
                      <input
                        placeholder="MM/YY"
                        value={payment.expiry}
                        onChange={(e) =>
                          setPayment((p) => ({ ...p, expiry: e.target.value }))
                        }
                        className="w-full p-3 rounded-xl bg-[#1a1b1e] border border-white/10 text-gray-100"
                      />
                      {errors.expiry && (
                        <p className="text-red-400 text-sm mt-1">
                          {errors.expiry}
                        </p>
                      )}
                    </div>
                    <div>
                      <input
                        placeholder="CVC"
                        value={payment.cvc}
                        onChange={(e) =>
                          setPayment((p) => ({ ...p, cvc: e.target.value }))
                        }
                        className="w-full p-3 rounded-xl bg-[#1a1b1e] border border-white/10 text-gray-100"
                      />
                      {errors.cvc && (
                        <p className="text-red-400 text-sm mt-1">
                          {errors.cvc}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                <label className="flex items-center gap-3 mt-4">
                  <input
                    type="radio"
                    checked={payment.method === "cod"}
                    onChange={() =>
                      setPayment((p) => ({ ...p, method: "cod" }))
                    }
                  />
                  <span className="text-gray-300">Cash on Delivery</span>
                </label>
                <p className="text-sm text-gray-400">
                  You will pay when the package arrives.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-[#141418] p-6 rounded-2xl border border-white/10 sticky top-24">
              <h2 className="font-semibold text-white mb-4">Order Summary</h2>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-gray-300">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-400">
                    <span>Discount ({appliedPromo.code})</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-300">
                  <span>Shipping</span>
                  <span>
                    {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-white">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={isPlacing}
                className="w-full bg-[#ff6a00] hover:bg-[#ff7f22] disabled:opacity-50 text-white py-3 rounded-xl font-semibold"
              >
                {isPlacing ? "Processing..." : "Pay Now"}
              </button>
              {payError && (
                <p className="text-red-400 text-sm mt-2">{payError}</p>
              )}

              <button
                onClick={() => navigate("/cart")}
                className="w-full mt-3 border border-white/10 text-gray-200 py-2 rounded-xl"
              >
                Back to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
