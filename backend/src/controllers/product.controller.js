const imagekit = require("../services/imagekit.service");
const productModel = require("../models/product.model.js");

const mongoose = require("mongoose");

const addProduct = async (req, res) => {
  try {
    const { title, description, price } = req.body;
    let images = req.files || req.file;
    console.log("from addProduct", images);
    console.log("from addProduct", req.body);

    // Ensure images is always an array
    if (!Array.isArray(images)) {
      images = images ? [images] : [];
    }

    if (!title || !description || !price || images.length === 0) {
      return res.status(400).json({ message: "Please fill all fields" });
    }

    const uploadPromises = images.map((file) =>
      imagekit.upload({
        file: file.buffer,
        fileName: `${Date.now()}_${file.originalname}`,
      })
    );

    const results = await Promise.all(uploadPromises);
    const imageUrls = results.map((result) => result.url);

    // Save in database
    const product = await productModel.create({
      title,
      description,
      price,
      image: imageUrls,
      seller: req.user._id, // Assuming req.user is set by auth middleware
    });

    res.status(201).json({ message: "Product added successfully", product });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// module.exports = { addProduct };

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // Find the product by ID and delete it
    const product = await productModel.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getProduct = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(id);

    // Find the product by ID
    const product = await productModel.findById(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ product });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getProducts = async (req, res) => {
  try {
    const products = await productModel.find();
    console.log("Fetched products:", products);
    return res.status(200).json({ products });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { addProduct, deleteProduct, getProduct, getProducts };
