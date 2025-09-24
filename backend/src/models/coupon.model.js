const mongoose = require("mongoose");

const couponSchema = new mongoose.Schema({
  code: {
    type: String,
    required: true,
    unique: true,
  },
  discount: {
    type: Number,
    required: true,
  },
  isValid: {
    type: Boolean,
    default: true,
  },
});

const couponModel = mongoose.model("Coupon", couponSchema);

module.exports = couponModel;
