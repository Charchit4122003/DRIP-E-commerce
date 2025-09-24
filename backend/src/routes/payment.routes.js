const express = require("express");
const router = express.Router();
const {
  createOrder,
  verifyPayment,
  paymentFailure,
} = require("../controllers/payment.controller");
const { requireAuth } = require("../middleware/auth.middleware");

router.post("/create-order", requireAuth, createOrder);
router.post("/verify", requireAuth, verifyPayment);
router.post("/failure", requireAuth, paymentFailure);

module.exports = router;
