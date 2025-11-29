const express = require("express");
const router = express.Router();
const products = require("../data/products");

let cart = []; // In-memory cart storage

// GET /cart - Returns the cart
router.get("/", (req, res) => {
  res.send("load cart");
});

// POST /cart - Creates a new order from the cart
router.post("/", (req, res) => {
  const { cart: incomingCart } = req.body;

  if (!incomingCart || !Array.isArray(incomingCart)) {
    return res.status(400).json({ message: "Invalid cart data" });
  }

  let totalCostCents = 0;
  const productsInOrder = incomingCart.map((cartItem) => {
    const product = products.find((p) => p.id === cartItem.productId);
    if (!product) {
      return res.status(400).json({ message: `Product not found: ${cartItem.productId}` });
    }

    const estimatedDeliveryTime = new Date();
    estimatedDeliveryTime.setDate(estimatedDeliveryTime.getDate() + 3);

    totalCostCents += product.priceCents * cartItem.quantity;

    return {
      productId: cartItem.productId,
      quantity: cartItem.quantity,
      estimatedDeliveryTime: estimatedDeliveryTime.toISOString(),
    };
  });

  const order = {
    id: Date.now().toString(),
    orderTime: new Date().toISOString(),
    totalCostCents,
    products: productsInOrder,
  };

  res.status(201).json(order);
});

module.exports = router;
