import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function OrderSuccess() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrder() {
      try {
        const res = await fetch(`http://localhost:5000/api/orders/${id}`, {
          credentials: "include",
        });
        const data = await res.json();
        if (data.success) {
          setOrder(data.order);
        } else {
          setError(data.message || "Failed to load order");
        }
      } catch (e) {
        setError("Network error");
      } finally {
        setLoading(false);
      }
    }
    fetchOrder();
  }, [id]);

  if (loading)
    return (
      <div className="min-h-screen bg-[#0f0f10] text-gray-300">
        <Navbar />
        <div className="p-8">Loading order...</div>
      </div>
    );
  if (error)
    return (
      <div className="min-h-screen bg-[#0f0f10] text-gray-300">
        <Navbar />
        <div className="p-8 text-red-400">{error}</div>
      </div>
    );
  if (!order) return null;

  const toRupees = (p) => (p / 100).toFixed(2);
  const totalItems = order.items.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="min-h-screen bg-[#0f0f10] text-gray-100">
      <Navbar />
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-2 text-white">Order Successful</h1>
        <p className="text-sm text-gray-400 mb-6">Order ID: {order._id}</p>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="md:col-span-2 space-y-4">
            {order.items.map((it) => (
              <div
                key={it.product}
                className="flex items-center justify-between bg-[#141418] p-4 rounded-xl border border-white/5"
              >
                <div>
                  <p className="font-medium text-white">{it.title}</p>
                  <p className="text-xs text-gray-400">Qty: {it.quantity}</p>
                </div>
                <p className="text-sm text-gray-200">
                  ₹{(it.price * it.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
          <div className="space-y-3 bg-[#141418] p-5 rounded-xl border border-white/5 h-fit">
            <h2 className="font-semibold mb-2 text-white">Summary</h2>
            <div className="flex justify-between text-sm">
              <span>Items</span>
              <span>{totalItems}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Discount</span>
              <span>-₹{toRupees(order.discountAmount)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Shipping</span>
              <span>₹{toRupees(order.shippingAmount)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Tax</span>
              <span>₹{toRupees(order.taxAmount)}</span>
            </div>
            <div className="flex justify-between font-semibold text-orange-400 pt-2 border-t border-white/10">
              <span>Total Paid</span>
              <span>₹{toRupees(order.totalAmount)}</span>
            </div>
          </div>
        </div>

        <div className="bg-[#141418] p-5 rounded-xl border border-white/5 mb-10">
          <h2 className="font-semibold mb-3 text-white">Shipping Address</h2>
          {order.address ? (
            <div className="text-sm text-gray-300 space-y-1">
              <p>{order.address.fullName || ""}</p>
              <p>{order.address.line1 || order.address.street || ""}</p>
              <p>
                {[
                  order.address.city,
                  order.address.state,
                  order.address.postalCode,
                ]
                  .filter(Boolean)
                  .join(", ")}
              </p>
              <p>{order.address.country}</p>
            </div>
          ) : (
            <p className="text-gray-500 text-sm">No address provided.</p>
          )}
        </div>

        <button
          onClick={() => navigate("/home")}
          className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 font-medium text-white"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}
