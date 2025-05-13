const express = require("express");
const cors = require("cors"); // Import the cors package
const productsRoutes = require("./routes/products");
const cartRoutes = require("./routes/cart");
const ordersRoutes = require("./routes/orders");
const documentationRoutes = require("./routes/documentation");
const products = require("./data/products");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors()); // Enable CORS for all routes

let orders = []; // In-memory storage for orders

// Routes
app.use("/products", productsRoutes);
app.use("/orders", ordersRoutes);
app.use("/api/cart", cartRoutes); // Integrate cart routes
app.use("/documentation", documentationRoutes); // Integrate documentation routes

// Root route
app.get("/api", (req, res) => {
  res.send("Hello! This is the backend.");
});

// First product route
app.get("/api/first", (req, res) => {
  res.json(products[0]);
});

// Route to fetch products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Route to create an order
app.post('/api/orders', (req, res) => {
  const { cart } = req.body;
  if (!cart || !Array.isArray(cart)) {
    return res.status(400).json({ message: 'Invalid cart data' });
  }
  const order = {
    id: Date.now().toString(),
    cart,
    createdAt: new Date(),
  };
  orders.push(order);
  res.status(201).json(order);
});

// Route to fetch created orders
app.get('/api/orders', (req, res) => {
  res.json(orders);
});

// Default route
app.get("/", (req, res) => {
  res.send("Hello! This is SuperSimpleDev's backend.");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
