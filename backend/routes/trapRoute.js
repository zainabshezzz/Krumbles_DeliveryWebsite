import express from "express";
import path from "path";
const router = express.Router();

// Serve React app for "trap" URLs
const reactAppPath = path.join(process.cwd(), "frontend", "dist"); // adjust if build folder differs

router.get(["/admin",  "/settings", "/config", "/dashboard"], (req, res) => {
  // Send React app index.html
  res.sendFile(path.join(reactAppPath, "index.html"));
});

export default router;
