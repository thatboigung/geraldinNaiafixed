import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Import products data
  const { products } = await import("./src/data/products");

  const blogPosts = [
    {
      id: "b1",
      title: "The making of the 'Fairy Puke' collection",
      date: "2024-05-10",
      excerpt: "Sharing the color-theory experiments and the sleepless nights that led to my most popular collection yet.",
      content: "..."
    },
    {
      id: "b2",
      title: "Sustainable Sourcing: Why I choose Organic Cotton",
      date: "2024-04-22",
      excerpt: "Deep dive into the ethics of the fashion industry and my commitment to the planet.",
      content: "..."
    }
  ];

  // API Routes
  app.get("/api/products", (req, res) => {
    res.json(products);
  });

  app.get("/api/products/:id", (req, res) => {
    const product = products.find(p => p.id === req.params.id);
    if (product) res.json(product);
    else res.status(404).json({ error: "Product not found" });
  });

  app.get("/api/blog", (req, res) => {
    res.json(blogPosts);
  });

  app.post("/api/order", (req, res) => {
    console.log("Order received:", req.body);
    res.json({ success: true, orderId: "ORD-" + Math.random().toString(36).substr(2, 9).toUpperCase() });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
