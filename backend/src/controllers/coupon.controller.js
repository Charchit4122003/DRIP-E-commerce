const express = require("express");
const mongoose = require("mongoose");
const couponModel = require("../models/coupon.model");

async function createCoupon(req, res) {
  const { code, discount } = req.body;

  if (!code || !discount) {
    return res
      .status(400)
      .json({ message: "Please provide all required fields" });
  }

  try {
    const isExistcoupon = await couponModel.findOne({
      code: code.toUpperCase(),
    });

    if (isExistcoupon) {
      return res.status(400).json({ message: "Coupon code already exists" });
    }

    const coupon = await couponModel.create({
      code: code.toUpperCase(),
      discount: discount,
    });
    res.status(200).json({ message: "coupon saved successfully", coupon });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

async function validateCoupon(req, res) {
  const { code } = req.body;

  if (!code) {
    return res.status(400).json({ message: "Please provide coupon code" });
  }

  try {
    const coupon = await couponModel.findOne({
      code: code.toUpperCase(),
      isValid: true,
    });

    if (!coupon) {
      return res
        .status(404)
        .json({ message: "Invalid or expired coupon code" });
    }

    res.status(200).json({
      message: "Coupon is valid",
      coupon: {
        code: coupon.code,
        discount: coupon.discount,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

async function applyCoupon(req, res) {
  const { code, subtotal } = req.body;

  if (!code || !subtotal) {
    return res
      .status(400)
      .json({ message: "Please provide coupon code and subtotal" });
  }

  try {
    const coupon = await couponModel.findOne({
      code: code.toUpperCase(),
      isValid: true,
    });

    if (!coupon) {
      return res
        .status(404)
        .json({ message: "Invalid or expired coupon code" });
    }

    // Calculate discount amount
    const discountAmount = (subtotal * coupon.discount) / 100;
    const finalAmount = subtotal - discountAmount;

    res.status(200).json({
      message: "Coupon applied successfully",
      coupon: {
        code: coupon.code,
        discount: coupon.discount,
      },
      discountAmount: discountAmount,
      finalAmount: finalAmount,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

async function getAllCoupons(req, res) {
  try {
    const coupons = await couponModel.find({ isValid: true });
    res.status(200).json({
      message: "Coupons fetched successfully",
      coupons: coupons,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

module.exports = { createCoupon, validateCoupon, applyCoupon, getAllCoupons };
