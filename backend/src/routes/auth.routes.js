const express = require("express");

const {
  registerUser,
  loginUser,
  registerSeller,
  loginSeller,
} = require("../controllers/auth.controller");

const { tokenCheck, roleCheck } = require("../middleware/auth.middleware");
const productModel = require("../models/product.model");
const upload = require("../services/multer");

const router = express.Router();

router.post("/user/register", registerUser);
router.post("/user/login", loginUser);
router.post("/seller/register", registerSeller);
router.post("/seller/login", loginSeller);

// router.post(
//   "/seller/addproduct",
//   tokenCheck,
//   roleCheck,
//   upload.single("image", 5),
//   async (req, res) => {
//     const { title, description, price } = req.body;
//     const image = req.file.path;

//     if (!title || !description || !price || !image) {
//       return res.status(400).json({ message: "Please fill all fields" });
//     }

//     const product = await productModel.create({
//       title,
//       description,
//       price,
//       image,
//     });

//     res.status(201).json({ message: "Product added successfully", product });
//   }
// );

module.exports = router;
