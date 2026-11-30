const multer = require("multer");
const path = require("path");
const crypto = require("crypto");
const { MAX_SIZE, MAX_FILES, isAllowedImage } = require("../utils/fileValidation");
const destination = path.join(__dirname, "../../uploads");
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, destination),
  filename: (_req, file, cb) => cb(null, `${Date.now()}-${crypto.randomBytes(8).toString("hex")}${path.extname(file.originalname).toLowerCase()}`)
});
module.exports = multer({
  storage, limits: { fileSize: MAX_SIZE, files: MAX_FILES },
  fileFilter: (_req, file, cb) => isAllowedImage(file) ? cb(null, true) : cb(new Error("INVALID_IMAGE"))
});
