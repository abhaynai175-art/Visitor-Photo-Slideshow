require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const connectDB = require("./src/config/db");
const visitorRoutes = require("./src/routes/visitorRoutes");
const photoRoutes = require("./src/routes/photoRoutes");

const app = express();
const uploads = path.join(__dirname, "uploads");
fs.mkdirSync(uploads, { recursive: true });
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json());
app.use("/uploads", express.static(uploads, { dotfiles: "deny", index: false }));
app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/visitors", visitorRoutes);
app.use("/api/photos", photoRoutes);
app.use((err, _req, res, _next) => {
  console.error(err);
  if (err.code === "LIMIT_FILE_SIZE") return res.status(400).json({ message: "Each photo must be 5 MB or smaller." });
  if (["LIMIT_FILE_COUNT", "LIMIT_UNEXPECTED_FILE"].includes(err.code)) return res.status(400).json({ message: "Upload a maximum of 5 photos at a time." });
  if (err.message === "INVALID_IMAGE") return res.status(400).json({ message: "Only JPG, PNG and WebP images are allowed." });
  res.status(err.status || 500).json({ message: err.message || "Server error." });
});
const PORT = process.env.PORT || 5000;
if (require.main === module) connectDB().then(() => app.listen(PORT, () => console.log(`API running on port ${PORT}`))).catch(err => { console.error(err); process.exit(1); });
module.exports = app;
