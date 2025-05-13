const express = require("express");
const router = express.Router();
const products = require("../data/products");

// GET /products - Returns the list of products
router.get("/", (req, res) => {
  res.json(products);
});

// GET /products/first - Returns the first product
router.get("/first", (req, res) => {
  if (products.length > 0) {
    res.json(products[0]);
  } else {
    res.status(404).send("No products found.");
  }
});

// GET /products/:id - Returns a specific product by ID
router.get("/:id", (req, res) => {
  const product = products.find((p) => p.id === req.params.id);
  if (product) {
    res.json(product);
  } else {
    res.status(404).send("Product not found.");
  }
});

module.exports = router;
