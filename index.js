const http = require("http");

let products = [];
let nextId = 1;

const server = http.createServer((req, res) => {
  if (req.method === "POST" && req.url === "/product") {
    let body = "";

    // Read raw request stream
    req.on("data", chunk => {
      body += chunk;
    });

    req.on("end", () => {
      let data;

      try {
        data = JSON.parse(body);
      } catch {
        res.writeHead(400, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ error: "Invalid JSON" }));
        
        //this throws error because .end expects string or buffer or unint8array
        // return res.end({ error: "Invalid JSON" });
      }

      const { id, name, price } = data;

      if (!name || typeof price !== "number") {
        res.writeHead(400, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ error: "name and price are required" }));
      }

      if (id) {
        const product = products.find(p => p.id === id);
        if (!product) {
          res.writeHead(404, { "Content-Type": "application/json" });
          return res.end(JSON.stringify({ error: "product not found" }));
        }

        product.name = name;
        product.price = price;

        res.writeHead(200, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ action: "updated", product }));
      }

      const product = {
        id: nextId++,
        name,
        price
      };

      products.push(product);

      res.writeHead(201, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ action: "created", product }));
    });

    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
