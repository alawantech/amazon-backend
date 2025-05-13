const express = require("express");
const router = express.Router();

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

  const newOrder = {
    id: `order-${Date.now()}`,
    orderTime: new Date().toISOString(),
    totalCostCents: cart.reduce((total, item) => total + item.quantity * 1000, 0), // Example calculation
    products: cart.map((item) => ({
      productId: item.productId,
      quantity: item.quantity,
      estimatedDeliveryTime: new Date(
        Date.now() + 3 * 24 * 60 * 60 * 1000
      ).toISOString(),
    })),
  };

  orders.push(newOrder);
  res.json(newOrder);
});

module.exports = router;
