const test = require("node:test");
const assert = require("node:assert/strict");
const { MAX_SIZE, MAX_FILES, isAllowedImage } = require("../src/utils/fileValidation");
test("allows matching JPG, PNG and WebP types", () => {
  for (const f of [
    { originalname: "photo.jpg", mimetype: "image/jpeg" },
    { originalname: "photo.png", mimetype: "image/png" },
    { originalname: "photo.webp", mimetype: "image/webp" }
  ]) assert.equal(isAllowedImage(f), true);
});
test("rejects unsupported and mismatched files", () => {
  assert.equal(isAllowedImage({ originalname: "doc.pdf", mimetype: "application/pdf" }), false);
  assert.equal(isAllowedImage({ originalname: "photo.jpg", mimetype: "image/png" }), false);
});
test("documents the configured upload limits", () => {
  assert.equal(MAX_SIZE, 5 * 1024 * 1024);
  assert.equal(MAX_FILES, 5);
});
