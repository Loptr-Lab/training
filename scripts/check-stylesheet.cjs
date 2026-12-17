#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const docs = path.join(root, "docs");
const expectedStylesheet = "docs/training.css";
const errors = [];

function collectFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const absolute = path.join(directory, entry.name);
    return entry.isDirectory() ? collectFiles(absolute) : [absolute];
  });
}

const files = collectFiles(docs);
const pages = files.filter((file) => file.toLowerCase().endsWith(".html"));
const stylesheets = files
  .filter((file) => file.toLowerCase().endsWith(".css"))
  .map((file) => path.relative(root, file).split(path.sep).join("/"));

if (stylesheets.length !== 1 || stylesheets[0] !== expectedStylesheet) {
  errors.push(
    "Expected the sole site stylesheet to be " +
      expectedStylesheet +
      "; found: " +
      (stylesheets.join(", ") || "none"),
  );
}

for (const file of pages) {
  const relativePage = path.relative(root, file).split(path.sep).join("/");
  const html = fs.readFileSync(file, "utf8");

  if (/<style(?:\s|>)/i.test(html)) {
    errors.push(relativePage + ": embedded <style> block found");
  }
  if (/\sstyle\s*=/i.test(html)) {
    errors.push(relativePage + ": inline style attribute found");
  }

  const stylesheetLinks = (html.match(/<link\b[^>]*>/gi) || []).filter((tag) =>
    /\brel\s*=\s*(["'])[^"']*\bstylesheet\b[^"']*\1/i.test(tag),
  );
  if (stylesheetLinks.length !== 1) {
    errors.push(
      relativePage +
        ": expected exactly one stylesheet link; found " +
        stylesheetLinks.length,
    );
    continue;
  }

  const href = stylesheetLinks[0].match(/\bhref\s*=\s*(["'])(.*?)\1/i)?.[2];
  if (!href) {
    errors.push(relativePage + ": stylesheet link has no href");
    continue;
  }

  const pageUrl = new URL("/" + relativePage, "https://training.invalid");
  const linkedUrl = new URL(href, pageUrl);
  const linkedPath = decodeURIComponent(linkedUrl.pathname).replace(/^\/+/, "");
  if (linkedPath !== expectedStylesheet) {
    errors.push(
      relativePage +
        ": stylesheet resolves to " +
        linkedPath +
        "; expected " +
        expectedStylesheet,
    );
  }
}

if (errors.length) {
  console.error(errors.map((error) => "FAIL " + error).join("\n"));
  process.exitCode = 1;
} else {
  console.log(
    "PASS: " +
      pages.length +
      " HTML pages use docs/training.css once; no inline styles or extra CSS files.",
  );
}
