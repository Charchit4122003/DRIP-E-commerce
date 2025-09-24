const express = require("express");
const userModel = require("../models/user.model");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");

async function registerUser(req, res) {
  const { username, email, password, role } = req.body;
  let firstName = "";
  let lastName = "";
  if (req.body.fullname) {
    firstName = req.body.fullname.firstName || "";
    lastName = req.body.fullname.lastName || "";
  }
  console.log(req.body);

  const isUserExist = await userModel.findOne({
    $or: [{ email }, { username }],
  });

  if (isUserExist) {
    return res
      .status(400)
      .json({ message: "already having account please login" });
  }

  const hashpassword = await bcrypt.hash(password, 10);

  const User = await userModel.create({
    username: username,
    email: email,
    fullname: {
      firstName: firstName,
      lastName: lastName,
    },
    role: role,
    password: hashpassword,
  });

  const token = jwt.sign({ id: User._id }, "sihshis");
  console.log(token);
  res.cookie("token", token);

  return res.status(201).json({ User, message: "created succesfully" });
}

async function loginUser(req, res) {
  try {
    const { email, password } = req.body;

    // 1. Find user by username or email
    const user = await userModel.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({ message: "Please register first" });
    }

    // 2. Compare password with hashed password
    if (!user.password) {
      return res.status(401).json({ message: "Password not set for user" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Password doesn’t match" });
    }

     const token = jwt.sign({ id: user._id }, "sihshis");
     console.log(token);
  res.cookie("token", token, {
    httpOnly: false,
    sameSite: "lax",
    secure: false,
  });

    // 3. If everything is correct
    res.status(200).json({ message: "Logged in successfully", user });
   
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

async function registerSeller(req, res) {
  const { username, email, password, role } = req.body;
  let firstName = "";
  let lastName = "";
  if (req.body.fullname) {
    firstName = req.body.fullname.firstName || "";
    lastName = req.body.fullname.lastName || "";
  }
  if (!username || !email || !firstName || !lastName || !password || !role) {
    return res.status(400).json({ message: "please fill all fields" });
  }

  const isExistSeller = await userModel.findOne({ email });
  if (isExistSeller) {
    return res
      .status(400)
      .json({ message: "you are not registered as seller" });
  }

  const hashpassword = await bcrypt.hash(password, 10);

  const Seller = await userModel.create({
    username: username,
    fullname: {
      firstName: firstName,
      lastName: lastName,
    },
    email: email,
    password: hashpassword,
    role: "seller",
  });

  const token = jwt.sign({ id: Seller._id }, "sihshis");
  res.cookie("token", token, {
    httpOnly: false,
    sameSite: "lax",
    secure: false,
  });
  return res
    .status(201)
    .json({ Seller, message: "Seller registered successfully" });
}

async function loginSeller(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Please fill all fields" });
  }

  const seller = await userModel.findOne({ email }).select("+password");
  if (!seller) {
    return res.status(401).json({ message: "Please register first" });
  }

  console.log(password, seller.password);

  const isMatch = await bcrypt.compare(password, seller.password);

  if (!isMatch) {
    return res.status(401).json({ message: "Password doesn’t match" });
  }

  const token = jwt.sign({ id: seller._id }, "sihshis");
  res.cookie("token", token, {
    httpOnly: false,
    sameSite: "lax",
    secure: false,
  });

  res.status(200).json({ message: "Logged in successfully", seller });
}

module.exports = {
  registerUser,
  loginUser,
  registerSeller,
  loginSeller,
};
