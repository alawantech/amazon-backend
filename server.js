const express = require("express");
const cors = require("cors"); // Import the cors package
const productsRoutes = require("./routes/products");
const cartRoutes = require("./routes/cart");
const ordersRoutes = require("./routes/orders");
const documentationRoutes = require("./routes/documentation");
const products = require("./data/products");
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors()); // Enable CORS for all routes

let orders = []; // In-memory storage for orders

// Routes
app.use("/products", productsRoutes);
app.use("/orders", ordersRoutes);
app.use("/cart", cartRoutes); // Integrate cart routes at /cart
app.use("/documentation", documentationRoutes); // Integrate documentation routes

// (removed /api endpoint so documentation is served at /documentation)

app.get("/hello", (req, res) => {
  res.send("This is the URL path /hello");
});

// Greeting endpoints
app.get('/greeting', (req, res) => {
  res.send('Hello!');
});

app.post('/greeting', (req, res) => {
  const { name } = req.body || {};
  if (!name) return res.status(400).send('Missing name');
  res.send(`Hi ${name}!`);
});

// Serve uploaded apple image if present, otherwise fall back to SVG
app.get('/images/apple.jpg', (req, res) => {
  const preferPath = path.join(__dirname, 'images', 'apple.jpg');
  const rootPath = path.join(__dirname, 'apple.jpg');

  if (fs.existsSync(preferPath)) {
    return res.sendFile(preferPath);
  }

  if (fs.existsSync(rootPath)) {
    return res.sendFile(rootPath);
  }

  const svg = `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240' viewBox='0 0 24 24'>\n  <circle cx='12' cy='12' r='10' fill='#c33'/>\n  <path d='M12 6c1-1 2-1 3-1s1 1 1 2c0 1-1 2-2 3s-3 1-4 0-1-3 0-4z' fill='#fff' opacity='0.1'/>\n  <path d='M14 3c.3.7.1 1.5-.5 2-.6.5-1.4.7-2 .4-.6-.3-.9-1-1-1.7C10.7 3.3 12 2.5 14 3z' fill='#2b7'/>\n</svg>`;
  res.set('Content-Type', 'image/svg+xml');
  res.send(svg);
});

// Default route
app.get("/", (req, res) => {
  res.send(`<!doctype html>
<html>
  <head><meta charset="utf-8"><title>AbubakarDev Backend</title></head>
  <body>
    <p>Hello! This is AbubakarDev's backend.</p>
    <p>Documentation page:<br><a href="/documentation">http://localhost:3000/documentation</a></p>
  </body>
</html>`);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
