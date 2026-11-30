const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  visitor: { type: mongoose.Schema.Types.ObjectId, ref: "Visitor", required: true },
  filename: { type: String, required: true },
  originalName: { type: String, required: true },
  mimeType: { type: String, required: true },
  size: { type: Number, required: true },
  consentConfirmed: { type: Boolean, required: true, default: false }
}, { timestamps: true });
module.exports = mongoose.model("Photo", schema);
