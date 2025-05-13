const express = require("express");
const router = express.Router();
const products = require("../data/products");

router.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Backend Documentation</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; margin: 20px; }
          h1 { color: #333; }
          pre { background: #f4f4f4; padding: 10px; border: 1px solid #ddd; }
          a { color: #007BFF; text-decoration: none; }
          a:hover { text-decoration: underline; }
        </style>
      </head>
      <body>
        <h1>Backend Documentation</h1>
        <p>This page shows you how to use this backend.</p>
        <h2>List of URL paths</h2>
        <ul>
          <li><a href="/api">GET /api</a> - Returns a greeting.</li>
          <li><a href="/api/first">GET /api/first</a> - Returns the first product.</li>
          <li><a href="/api/products">GET /api/products</a> - Returns the list of products.</li>
          <li><a href="/api/cart">GET /api/cart</a> - Loads a fake cart.</li>
          <li>POST /api/cart - Takes a cart and creates a new order.</li>
        </ul>
        <h2>GET /api</h2>
        <p>Returns a greeting (string).</p>
        <pre>Response: "Hello! This is the backend."</pre>
        <h2>GET /api/first</h2>
        <p>Returns the first product in the Amazon project as a JSON string.</p>
        <pre>Response: ${JSON.stringify(products[0], null, 2)}</pre>
        <h2>GET /api/products</h2>
        <p>Returns the list of products in the Amazon project as a JSON string.</p>
        <pre>Response: [ ... ]</pre>
        <h2>GET /api/cart</h2>
        <p>Loads a fake cart.</p>
        <pre>Response: [ ... ]</pre>
        <h2>POST /api/cart</h2>
        <p>Takes a cart and creates a new order.</p>
        <pre>
Request:
{
  cart: [
    { productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6", quantity: 2, deliveryOptionId: "1" },
    { productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d", quantity: 1, deliveryOptionId: "2" }
  ]
}
Response:
{
  "id": "0e3713e6-209f-4bef-a3e2-ca267ad830ea",
  "orderTime": "2024-02-27T20:57:02.235Z",
  "totalCostCents": 5800,
  "products": [
    { "productId": "e43638ce-6aa0-4b85-b27f-e1d07eb678c6", "quantity": 2, "estimatedDeliveryTime": "2024-03-01T20:57:02.235Z" },
    { "productId": "15b6fc6f-327a-4ec4-896f-486349e85a3d", "quantity": 1, "estimatedDeliveryTime": "2024-03-01T20:57:02.235Z" }
  ]
}
        </pre>
      </body>
    </html>
  `);
});

module.exports = router;
