const express = require("express");
const coupon = require("../controllers/coupon.controller");

const router = express.Router();

router.post("/create", coupon.createCoupon);
router.post("/validate", coupon.validateCoupon);
router.post("/apply", coupon.applyCoupon);
router.get("/get-all", coupon.getAllCoupons);

module.exports = router;
