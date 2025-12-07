const express = require("express");
const router = express.Router();
const products = require("../data/products");

router.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>AbubakarDev Backend Documentation</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; margin: 20px; }
          h1, h2 { border-bottom: 1px solid #ddd; padding-bottom: 10px; }
          .title { font-size: 2em; color: #333; }
          .url-list a { color: green; text-decoration: none; }
          .url-list a:hover { text-decoration: underline; }
          .endpoint-section { margin-bottom: 40px; }
          .back-to-top { display: block; margin-top: 20px; }
          pre { background: #f4f4f4; padding: 10px; border: 1px solid #ddd; }
        </style>
      </head>
      <body>
        <h1 class="title" id="title">Documentation Page</h1>
        <p>This page shows you how to use this backend.</p>

        <h2>Intro</h2>
        <p>To use this backend, send an HTTP request to the URL: <a href="http://localhost:3000">http://localhost:3000</a></p>

        <h2>List of URL paths</h2>
        <ul class="url-list">
          <li><a href="#get-root">GET /</a></li>
          <li><a href="#get-hello">GET /hello</a></li>
          <li><a href="#get-products-first">GET /products/first</a></li>
          <li><a href="#get-documentation">GET /documentation</a></li>
          <li><a href="#get-images-apple">GET /images/apple.jpg</a></li>
          <li><a href="#get-products">GET /products</a></li>
          <li><a href="#get-cart">GET /cart</a></li>
          <li><a href="#post-orders">POST /orders</a></li>
          <li><a href="#get-greeting">GET /greeting</a></li>
          <li><a href="#post-greeting">POST /greeting</a></li>
        </ul>

        <div id="get-root" class="endpoint-section">
          <h2>GET /</h2>
          <p><strong>Description:</strong> Returns a string.</p>
          <p><strong>Response:</strong></p>
          <pre>Hello! This is AbubakarDev's backend.

Documentation page:
<a href="/documentation">http://localhost:3000/documentation</a></pre>
          <a href="#title" class="back-to-top">Back to top</a>
        </div>

        <div id="get-hello" class="endpoint-section">
          <h2>GET /hello</h2>
          <p><strong>Description:</strong> Returns a string.</p>
          <p><strong>Response:</strong></p>
          <pre>This is the URL path /hello</pre>
          <a href="#title" class="back-to-top">Back to top</a>
        </div>

        <div id="get-products-first" class="endpoint-section">
          <h2>GET /products/first</h2>
          <p><strong>Description:</strong> Returns the first product in the Amazon project as a JSON string.</p>
          <p><strong>Response:</strong></p>
          <pre>${JSON.stringify(products[0], null, 2)}</pre>
          <a href="#title" class="back-to-top">Back to top</a>
        </div>

        <div id="get-documentation" class="endpoint-section">
          <h2>GET /documentation</h2>
          <p><strong>Description:</strong> Returns the HTML of the documentation page (the current page) as a string.</p>
          <p><strong>Response:</strong></p>
          <pre>
&lt;!DOCTYPE html&gt;
&lt;html&gt;
  &lt;head&gt;
    &lt;title&gt;SuperSimpleDev Backend Documentation&lt;/title&gt;
    ...
  &lt;/body&gt;
&lt;/html&gt;
          </pre>
          <a href="#title" class="back-to-top">Back to top</a>
        </div>

        <div id="get-images-apple" class="endpoint-section">
          <h2>GET /images/apple.jpg</h2>
          <p><strong>Description:</strong> Returns an image of an apple.</p>
          <p><strong>Response:</strong> (Image data)</p>
          <a href="#title" class="back-to-top">Back to top</a>
        </div>

        <div id="get-products" class="endpoint-section">
          <h2>GET /products</h2>
          <p><strong>Description:</strong> Returns the list of products in the Amazon project as a JSON string.</p>
          <p><strong>Response:</strong></p>
          <pre>[
  ${JSON.stringify(products[0], null, 2)},
  ${JSON.stringify(products[1], null, 2)},
  ...
]</pre>
          <a href="#title" class="back-to-top">Back to top</a>
        </div>

        <div id="get-cart" class="endpoint-section">
          <h2>GET /cart</h2>
          <p><strong>Description:</strong> Loads a fake cart.</p>
          <p><strong>Response:</strong></p>
          <pre>load cart</pre>
          <a href="#title" class="back-to-top">Back to top</a>
        </div>

        <div id="post-orders" class="endpoint-section">
          <h2>POST /orders</h2>
          <p><strong>Description:</strong> Takes a cart and creates a new order.</p>
          <p><strong>Request:</strong> In your request, send a cart array.</p>
          <pre>
{
  "cart": [
    { "productId": "e43638ce-6aa0-4b85-b27f-e1d07eb678c6", "quantity": 2, "deliveryOptionId": "1" },
    { "productId": "15b6fc6f-327a-4ec4-896f-486349e85a3d", "quantity": 1, "deliveryOptionId": "2" }
  ]
}
          </pre>
          <p><strong>Response:</strong> Returns a new order object.</p>
          <pre>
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
          <a href="#title" class="back-to-top">Back to top</a>
        </div>

        <div id="get-greeting" class="endpoint-section">
          <h2>GET /greeting</h2>
          <p><strong>Description:</strong> Returns a greeting (string).</p>
          <p><strong>Response:</strong></p>
          <pre>Hello!</pre>
          <a href="#title" class="back-to-top">Back to top</a>
        </div>

        <div id="post-greeting" class="endpoint-section">
          <h2>POST /greeting</h2>
          <p><strong>Description:</strong> Returns a greeting (string).</p>
          <p><strong>Request:</strong> Send a JSON with a name property.</p>
          <pre>{ "name": "AbubakarDev" }</pre>
          <p><strong>Response:</strong></p>
          <pre>Hi AbubakarDev!</pre>
          <a href="#title" class="back-to-top">Back to top</a>
        </div>
      </body>
    </html>
  `);
});

module.exports = router;
