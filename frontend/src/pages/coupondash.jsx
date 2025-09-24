import React, { useState, useEffect } from "react";
import { Plus, Percent, Code, Trash2, Edit } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const CouponDashboard = () => {
  const navigate = useNavigate();
  const [coupons, setCoupons] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    code: "",
    discount: "",
    type: "percentage",
  });

  // Fetch coupons from backend on component mount
  useEffect(() => {
    const fetchCoupons = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/coupons/get-all",
          {
            credentials: "include",
          }
        );
        if (response.ok) {
          const data = await response.json();
          setCoupons(data.coupons || []);
        }
      } catch (error) {
        console.error("Error fetching coupons:", error);
      }
    };
    fetchCoupons();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.code || !formData.discount) {
      alert("Please fill all fields");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/coupons/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code: formData.code.toUpperCase(),
          discount: parseFloat(formData.discount),
        }),
        credentials: "include",
      });

      const data = await response.json();

      if (response.ok) {
        const newCoupon = {
          _id: data.coupon._id,
          code: data.coupon.code,
          discount: data.coupon.discount,
          type: "percentage",
        };
        setCoupons([...coupons, newCoupon]);
        setFormData({ code: "", discount: "", type: "percentage" });
        setShowForm(false);
        alert("Coupon created successfully!");
      } else {
        alert(data.message || "Error creating coupon");
      }
    } catch (error) {
      console.error("Error creating coupon:", error);
      alert("Error creating coupon. Please try again.");
    }
  };

  const deleteCoupon = (id) => {
    setCoupons(coupons.filter((coupon) => coupon._id !== id));
  };
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Coupon Dashboard
            </h1>
            <p className="text-muted-foreground">
              Manage your discount coupons and promotional codes
            </p>
          </div>

          {/* Add Coupon Button */}
          <div className="mb-6">
            <button
              onClick={() => setShowForm(!showForm)}
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-primary-foreground px-4 py-2 rounded-lg font-medium transition-colors duration-200 shadow-sm"
            >
              <Plus size={20} />
              Add New Coupon
            </button>
          </div>

          {/* Add Coupon Form */}
          {showForm && (
            <div className="bg-card rounded-lg shadow-sm border border-border p-6 mb-6">
              <h2 className="text-xl font-semibold text-card-foreground mb-4">
                Create New Coupon
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Coupon Code
                    </label>
                    <div className="relative">
                      <Code
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
                        size={18}
                      />
                      <input
                        type="text"
                        value={formData.code}
                        onChange={(e) =>
                          setFormData({ ...formData, code: e.target.value })
                        }
                        placeholder="Enter coupon code"
                        className="w-full pl-10 pr-4 py-3 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-input-focus outline-none transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Discount Value
                    </label>
                    <div className="relative">
                      <Percent
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
                        size={18}
                      />
                      <input
                        type="number"
                        value={formData.discount}
                        onChange={(e) =>
                          setFormData({ ...formData, discount: e.target.value })
                        }
                        placeholder="Enter discount amount"
                        className="w-full pl-10 pr-4 py-3 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-input-focus outline-none transition-colors"
                        required
                        min="0"
                        step="0.01"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Discount Type
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) =>
                      setFormData({ ...formData, type: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-input-focus outline-none transition-colors bg-background"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Amount ($)</option>
                  </select>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    className="bg-primary hover:bg-primary-hover text-primary-foreground px-6 py-2 rounded-lg font-medium transition-colors duration-200"
                  >
                    Create Coupon
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="bg-secondary hover:bg-secondary-hover text-secondary-foreground px-6 py-2 rounded-lg font-medium transition-colors duration-200"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Coupons Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coupons.map((coupon) => (
              <div
                key={coupon._id || coupon.id}
                className="bg-card rounded-lg shadow-sm border border-border p-6 hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Code className="text-primary" size={18} />
                      <h3 className="font-bold text-lg text-card-foreground">
                        {coupon.code}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <Percent className="text-muted-foreground" size={16} />
                      <span className="text-2xl font-bold text-primary">
                        {coupon.type === "percentage"
                          ? `${coupon.discount}%`
                          : `$${coupon.discount}`}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {coupon.type === "percentage" ? "off" : "discount"}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-1">
                    <button className="p-2 text-muted-foreground hover:text-primary hover:bg-secondary rounded-md transition-colors duration-200">
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => deleteCoupon(coupon._id || coupon.id)}
                      className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-md transition-colors duration-200"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">
                    {coupon.type === "percentage"
                      ? "Percentage Discount"
                      : "Fixed Amount"}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {coupons.length === 0 && (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-muted rounded-full mb-4">
                <Percent className="text-muted-foreground" size={24} />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2">
                No coupons yet
              </h3>
              <p className="text-muted-foreground mb-4">
                Create your first coupon to get started
              </p>
              <button
                onClick={() => setShowForm(true)}
                className="bg-primary hover:bg-primary-hover text-primary-foreground px-4 py-2 rounded-lg font-medium transition-colors duration-200"
              >
                Add Your First Coupon
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CouponDashboard;
