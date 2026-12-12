const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");

const html = fs.readFileSync("index.html", "utf8");
const css = fs.readFileSync("style.css", "utf8");

test("page exposes essential metadata and landmarks", () => {
  assert.match(html, /<html lang="fa" dir="rtl">/);
  assert.match(html, /name="viewport"/);
  assert.match(html, /name="description"/);
  assert.match(html, /<main\b/);
  assert.match(html, /<nav aria-label=/);
  assert.match(html, /<footer\b/);
  assert.match(html, /class="skip-link"/);
});

test("page has a mobile layout and accessible interaction states", () => {
  assert.match(css, /@media\s*\(max-width:/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /:focus-visible/);
});
