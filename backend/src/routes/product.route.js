const express = require("express");
const {
  addProduct,
  deleteProduct,
  getProducts,
  getProduct,
} = require("../controllers/product.controller");
const { tokenCheck } = require("../middleware/auth.middleware");
const upload = require("../services/multer");

const router = express.Router();

router.post("/add", tokenCheck, upload.single("image", 5), addProduct);
// ye route saare products ko get karne ke liye hai
router.get("/get-all",  getProducts);

router.delete("/:id", tokenCheck, deleteProduct);
// ye route particular product ko get karne ke liye hai
router.get("/:id", tokenCheck, getProduct);

module.exports = router;
