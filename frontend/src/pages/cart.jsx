import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  Heart,
  ArrowLeft,
  ShoppingCart,
  Gift,
  Shield,
  Truck,
  CreditCard,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
const ShoppingCartPage = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, appliedPromo, setAppliedPromo } = useCart();
  const cartItems = cart;

  const [promoCode, setPromoCode] = useState("");
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [removingItems, setRemovingItems] = useState(new Set());
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discount = appliedPromo ? (subtotal * appliedPromo.discount) / 100 : 0;
  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = (subtotal - discount) * 0.08;
  const total = subtotal - discount + shipping + tax;

  // You can implement updateQuantity and removeItem using context if needed

  const applyPromoCode = async () => {
    if (!promoCode.trim()) {
      alert("Please enter a coupon code");
      return;
    }

    setIsApplyingCoupon(true);

    try {
      const response = await fetch("http://localhost:5000/api/coupons/apply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code: promoCode,
          subtotal: subtotal,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        const promoObj = {
          code: data.coupon.code,
          discount: data.coupon.discount,
        };
        setAppliedPromo(promoObj);
        setPromoCode("");
        alert(`Coupon applied! You saved $${data.discountAmount.toFixed(2)}`);
      } else {
        alert(data.message || "Invalid coupon code");
      }
    } catch (error) {
      console.error("Error applying coupon:", error);
      alert("Error applying coupon. Please try again.");
    } finally {
      setIsApplyingCoupon(false);
    }
  };

  const handleCheckout = () => {
    // Navigate to checkout page where user can fill address and payment details
    navigate("/checkout");
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#0f0f10] flex items-center justify-center p-4 text-gray-100">
        <div className="text-center max-w-md">
          <div className="bg-white/10 w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="text-gray-300" size={48} />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">
            Your cart is empty
          </h2>
          <p className="text-gray-400 mb-8">
            Looks like you haven't added anything to your cart yet.
          </p>
          <button
            onClick={() => navigate("/home")}
            className="bg-[#ff6a00] hover:bg-[#ff7f22] text-white px-8 py-3 rounded-xl font-semibold transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f0f10] text-gray-100">
      <Navbar />
      {/* Header */}
      <div className="bg-transparent">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
              <ArrowLeft size={20} className="text-gray-300" />
            </button>
            <div className="flex items-center gap-3">
              <ShoppingCart className="text-[#ff6a00]" size={24} />
              <h1 className="text-2xl font-bold text-white">Shopping Cart</h1>
              <span className="bg-[#ff6a00]/20 text-[#ff6a00] text-sm font-medium px-2 py-1 rounded-full">
                {cartItems.length} items
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-[#141418] rounded-2xl shadow-sm border border-white/10 p-6">
              <h2 className="text-xl font-semibold text-white mb-6">
                Cart Items
              </h2>

              <div className="space-y-6">
                {cartItems.map((item) => (
                  <div
                    key={item._id || item.id}
                    className={`flex gap-4 p-4 bg-[#1a1b1e] rounded-xl border border-white/5 transition-all duration-300 ${
                      removingItems.has(item.id)
                        ? "opacity-0 transform scale-95"
                        : "opacity-100 transform scale-100"
                    }`}
                  >
                    <div className="relative">
                      <img
                        src={
                          Array.isArray(item.image) ? item.image[0] : item.image
                        }
                        alt={item.title}
                        className="w-24 h-24 object-cover rounded-lg"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold text-white truncate">
                            {item.title}
                          </h3>
                        </div>
                        <button
                          onClick={() => removeFromCart(item._id)}
                          className="p-2 text-gray-400 hover:text-red-400 hover:bg-white/10 rounded-lg transition-all"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center border border-white/10 rounded-lg">
                            <button
                              onClick={() => {
                                /* implement quantity update if needed */
                              }}
                              className="p-2 hover:bg-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                              disabled={item.quantity <= 1}
                            >
                              <Minus size={14} />
                            </button>
                            <span className="px-4 py-2 text-sm font-medium bg-transparent min-w-[3rem] text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => {
                                /* implement quantity update if needed */
                              }}
                              className="p-2 hover:bg-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <button className="p-2 text-gray-400 hover:text-red-400 hover:bg-white/10 rounded-lg transition-all">
                            <Heart size={16} />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="font-bold text-lg text-white">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                          <p className="text-sm text-gray-400">
                            ${item.price} each
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Trust Badges */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <div className="bg-green-500/10 p-2 rounded-lg">
                      <Shield className="text-green-400" size={20} />
                    </div>
                    <span className="text-xs text-gray-400">
                      Secure Payment
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="bg-blue-500/10 p-2 rounded-lg">
                      <Truck className="text-blue-400" size={20} />
                    </div>
                    <span className="text-xs text-gray-400">Free Shipping</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="bg-purple-500/10 p-2 rounded-lg">
                      <Gift className="text-purple-400" size={20} />
                    </div>
                    <span className="text-xs text-gray-400">Gift Wrapping</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#141418] rounded-2xl shadow-sm border border-white/10 p-6 sticky top-24">
              <h2 className="text-xl font-semibold text-white mb-6">
                Order Summary
              </h2>

              {/* Promo Code */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Promo Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter code"
                    className="flex-1 px-3 py-2 bg-[#1a1b1e] border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff6a00] focus:border-transparent text-gray-100 placeholder:text-gray-500"
                  />
                  <button
                    onClick={applyPromoCode}
                    disabled={isApplyingCoupon}
                    className="px-4 py-2 bg-[#ff6a00] hover:bg-[#ff7f22] text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isApplyingCoupon ? "Applying..." : "Apply"}
                  </button>
                </div>
                {appliedPromo && (
                  <div className="mt-2 p-2 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <p className="text-sm text-green-400 font-medium">
                      ✓ {appliedPromo.code} applied - {appliedPromo.discount}%
                      off
                    </p>
                  </div>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-300">
                  <span>Subtotal ({cartItems.length} items)</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-green-400">
                    <span>Discount</span>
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

                <div className="border-t border-white/10 pt-3">
                  <div className="flex justify-between font-bold text-lg text-white">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full bg-[#ff6a00] hover:bg-[#ff7f22] text-white py-4 rounded-xl font-semibold text-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
              >
                {isCheckingOut ? (
                  <>
                    <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard size={20} />
                    Checkout
                  </>
                )}
              </button>

              <div className="mt-4 text-center">
                <p className="text-xs text-gray-400">
                  Free shipping on orders over $100
                </p>
              </div>

              {/* Continue Shopping */}
              <button
                onClick={() => navigate("/home")}
                className="w-full mt-4 border-2 border-white/10 hover:border-white/20 text-gray-200 py-3 rounded-xl font-medium transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCartPage;
