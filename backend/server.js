import express from "express";
import cors from "cors";
import { initDb, getContent, setContent } from "./db.js";

const app = express();
const port = process.env.PORT || 5175;
const adminEmail = process.env.ADMIN_EMAIL || "admin@gmail.com";
const adminPassword = process.env.ADMIN_PASSWORD || "1234";
const adminToken = process.env.ADMIN_TOKEN || "admin-token";

app.use(
  cors({
    origin: process.env.FRONTEND_ORIGIN || "*",
    methods: ["GET", "POST", "PUT"],
    allowedHeaders: ["Content-Type", "x-auth-token"],
  }),
);
app.use(express.json({ limit: "1mb" }));

const requireAdmin = (req, res, next) => {
  const token = req.header("x-auth-token");
  if (!token || token !== adminToken) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  return next();
};

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/login", (req, res) => {
  const { email, password } = req.body || {};
  if (email === adminEmail && password === adminPassword) {
    return res.json({ token: adminToken });
  }
  return res.status(401).json({ message: "Invalid credentials" });
});

app.get("/api/content", async (req, res) => {
  try {
    const content = await getContent();
    return res.json(content);
  } catch (err) {
    return res.status(500).json({ message: "Failed to load content" });
  }
});

app.put("/api/content", requireAdmin, async (req, res) => {
  try {
    await setContent(req.body);
    return res.json({ status: "saved" });
  } catch (err) {
    return res.status(500).json({ message: "Failed to save content" });
  }
});

initDb()
  .then(() => {
    app.listen(port, () => {
      console.log(`Backend listening on ${port}`);
    });
  })
  .catch((err) => {
    console.error("Failed to initialize database", err);
    process.exit(1);
  });
