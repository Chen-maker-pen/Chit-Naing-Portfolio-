import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import "dotenv/config";
import chat from "./api/chat";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Portfolio server is healthy" });
  });

  app.all("/api/chat", chat);

  // Mock finance data simulation for the dashboard
  app.get("/api/finance/mock-data", (req, res) => {
    res.json({
      balance: 12540.50,
      recentTransactions: [
        { id: "1", amount: -150.20, category: "Food & Drinks", date: new Date().toISOString(), type: "expense" },
        { id: "2", amount: 2500.00, category: "Salary", date: new Date().toISOString(), type: "income" },
        { id: "3", amount: -45.00, category: "Transport", date: new Date().toISOString(), type: "expense" },
      ],
      analytics: [
        { day: "Mon", spent: 120 },
        { day: "Tue", spent: 250 },
        { day: "Wed", spent: 180 },
        { day: "Thu", spent: 300 },
        { day: "Fri", spent: 150 },
        { day: "Sat", spent: 400 },
        { day: "Sun", spent: 220 },
      ]
    });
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
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
