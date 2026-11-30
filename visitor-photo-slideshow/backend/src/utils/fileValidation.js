const path = require("path");
const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_SIZE = 5 * 1024 * 1024;
const MAX_FILES = 5;
function isAllowedImage(file) {
  const ext = path.extname(file.originalname || "").toLowerCase();
  return ALLOWED.has(file.mimetype) && [".jpg", ".jpeg", ".png", ".webp"].includes(ext);
}
module.exports = { ALLOWED, MAX_SIZE, MAX_FILES, isAllowedImage };
