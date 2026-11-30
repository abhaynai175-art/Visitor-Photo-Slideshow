const router = require("express").Router();
const Visitor = require("../models/Visitor");
router.post("/register", async (req, res, next) => {
  try {
    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    if (!name || name.length > 80) return res.status(400).json({ message: "Enter a name (maximum 80 characters)." });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return res.status(400).json({ message: "Enter a valid email address." });
    let visitor = await Visitor.findOne({ email });
    let returning = Boolean(visitor);
    if (!visitor) {
      try { visitor = await Visitor.create({ name, email }); }
      catch (e) {
        if (e.code !== 11000) throw e;
        visitor = await Visitor.findOne({ email }); returning = true;
      }
    }
    res.json({ visitor: { id: visitor._id, name: visitor.name }, returning });
  } catch (e) { next(e); }
});
module.exports = router;
