const router = require("express").Router();
const Photo = require("../models/Photo");
const Visitor = require("../models/Visitor");
const upload = require("../middleware/upload");

router.post("/upload", (req, res, next) => {
  upload.array("photos", 5)(req, res, async err => {
    if (err) return next(err);
    try {
      if (req.body.consent !== "true") return res.status(400).json({ message: "Consent is required." });
      if (!req.files || !req.files.length) return res.status(400).json({ message: "Choose at least one photo." });
      const visitor = await Visitor.findById(req.body.visitorId);
      if (!visitor) return res.status(404).json({ message: "Visitor not found. Please register again." });
      const records = req.files.map(f => ({
        visitor: visitor._id, filename: f.filename, originalName: f.originalname,
        mimeType: f.mimetype, size: f.size, consentConfirmed: true
      }));
      const saved = await Photo.insertMany(records);
      res.status(201).json({ message: `${saved.length} photo(s) uploaded successfully.`, count: saved.length });
    } catch (e) { next(e); }
  });
});
router.get("/slideshow", async (req, res, next) => {
  try {
    const photos = await Photo.find({ consentConfirmed: true }).sort({ createdAt: 1, _id: 1 }).lean();
    const base = `${req.headers["x-forwarded-proto"] || req.protocol}://${req.get("host")}`;
    res.json(photos.map(p => ({ id: String(p._id), url: `${base}/uploads/${encodeURIComponent(p.filename)}`, createdAt: p.createdAt })));
  } catch (e) { next(e); }
});
module.exports = router;
