const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

// Basic auth (no role restriction) - use for general authenticated user actions (checkout, payments)
async function requireAuth(req, res, next) {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: "unauthorized" });
    const decoded = jwt.verify(token, "sihshis"); // TODO: move secret to env
    if (!decoded) return res.status(401).json({ message: "unauthorized" });
    const user = await userModel.findById(decoded.id);
    if (!user) return res.status(401).json({ message: "unauthorized" });
    req.user = user;
    next();
  } catch (e) {
    return res.status(401).json({ message: "unauthorized" });
  }
}

// Seller-only restriction (keeps former behavior for seller-required routes)
async function requireSeller(req, res, next) {
  await requireAuth(req, res, async function afterAuth(err) {
    if (err) return; // requireAuth already responded
    const user = req.user;
    if (!user.role || user.role !== "seller") {
      return res.status(403).json({ message: "forbidden" });
    }
    next();
  });
}

// Backwards compatibility: existing imports using tokenCheck expect seller restriction
const tokenCheck = requireSeller;

module.exports = { requireAuth, requireSeller, tokenCheck };
