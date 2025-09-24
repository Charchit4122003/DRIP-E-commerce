const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    razorpayOrderId: { type: String, required: true, index: true },
    razorpayPaymentId: { type: String },
    razorpaySignature: { type: String },
    amount: { type: Number, required: true }, // store in smallest currency unit (paise)
    currency: { type: String, default: "INR" },
    status: {
      type: String,
      enum: ["created", "attempted", "paid", "failed"],
      default: "created",
    },
    notes: { type: Object },
    error: {
      code: String,
      description: String,
      source: String,
      step: String,
      reason: String,
      metadata: Object,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Payment", paymentSchema);
