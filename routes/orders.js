const express = require("express");
const router = express.Router();
const products = require("../data/products");
const crypto = require("crypto");

let orders = []; // In-memory storage for orders

// GET /orders - Returns the list of orders
router.get("/", (req, res) => {
  res.json(orders);
});

// POST /orders - Creates a new order
router.post("/", (req, res) => {
  const { cart } = req.body;

  if (!cart || !Array.isArray(cart)) {
    return res.status(400).send("Invalid cart data.");
  }

  // Validate products exist and compute total
  let totalCostCents = 0;
  for (const item of cart) {
    const prod = products.find((p) => p.id === item.productId);
    if (!prod) {
      return res.status(400).json({ message: `Product not found: ${item.productId}` });
    }
    const qty = Number(item.quantity) || 0;
    totalCostCents += prod.priceCents * qty;
  }

  const productsInOrder = cart.map((item) => ({
    productId: item.productId,
    quantity: item.quantity,
    estimatedDeliveryTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
  }));

  const newOrder = {
    id: typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : `order-${Date.now()}`,
    orderTime: new Date().toISOString(),
    totalCostCents,
    products: productsInOrder,
  };

  orders.push(newOrder);
  res.status(201).json(newOrder);
});

module.exports = router;
