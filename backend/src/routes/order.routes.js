const express = require("express");
const router = express.Router();
const Order = require("../models/order.model");
const { requireAuth } = require("../middleware/auth.middleware");

// GET /api/orders/:id - fetch order belonging to authenticated user
router.get("/:id", requireAuth, async (req, res) => {
  try {
    const { id } = req.params;
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid order id" });
    }
    const order = await Order.findOne({ _id: id, user: req.user._id }).populate(
      "items.product",
      "title price"
    );
    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }
    return res.json({ success: true, order });
  } catch (err) {
    console.error("[GET /orders/:id] error", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;
