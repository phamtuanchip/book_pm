"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");
const manifest = JSON.parse(fs.readFileSync(path.join(root, "book", "manifest.json"), "utf8"));
const index = path.join(dist, "index.html");
const pages = [index];
const slugs = new Set();
for (const part of manifest.parts) for (const chapter of part.chapters) {
  assert.match(part.id, /^[a-z0-9-]+$/);
  assert.match(chapter.slug, /^[a-z0-9-]+$/);
  assert(!slugs.has(chapter.slug), `Slug trùng: ${chapter.slug}`);
  slugs.add(chapter.slug);
  assert(fs.existsSync(path.join(root, "book", part.id, chapter.slug + ".md")), `Thiếu nguồn: ${chapter.slug}`);
  pages.push(path.join(dist, part.id, chapter.slug + ".html"));
}

let links = 0;
const known = new Set(pages);
const indexHtml = fs.readFileSync(index, "utf8");
for (const file of pages) {
  const html = fs.readFileSync(file, "utf8");
  assert.match(html, /<html lang="vi">/);
  assert.equal((html.match(/<article>/gi) || []).length, 1, file);
  assert.match(html, /<h1(?:\s[^>]*)?>/i, file);
  assert(!html.includes('class="tbd"'), `Chương chưa có nội dung: ${file}`);
  for (const [, href] of html.matchAll(/\b(?:href|src)="([^"]+)"/gi)) {
    if (/^(?:[a-z][a-z0-9+.-]*:|#|\/\/)/i.test(href)) continue;
    const target = path.resolve(path.dirname(file), decodeURIComponent(href.split(/[?#]/)[0]));
    assert(target.startsWith(dist + path.sep) && fs.existsSync(target), `Liên kết hỏng: ${file} → ${href}`);
    if (target.endsWith(".html")) assert(known.has(target), `Trang không có trong manifest: ${href}`);
    links++;
  }
  if (file !== index) {
    const href = "./" + path.relative(dist, file).split(path.sep).join("/");
    assert(indexHtml.includes(`href="${href}"`), `Trang bị thiếu trong mục lục: ${href}`);
  }
}

assert(fs.existsSync(path.join(dist, ".nojekyll")), "Build không được xóa .nojekyll.");
const pdfs = fs.readdirSync(dist).filter((file) => file.endsWith(".pdf"));
assert(pdfs.length > 0, "Build HTML không được xóa PDF phát hành.");
for (const pdf of pdfs) {
  const fd = fs.openSync(path.join(dist, pdf), "r");
  const header = Buffer.alloc(5);
  try { fs.readSync(fd, header); } finally { fs.closeSync(fd); }
  assert.equal(header.toString(), "%PDF-", `PDF không hợp lệ: ${pdf}`);
}
console.log(`Đạt: ${pages.length} trang HTML, ${links} liên kết nội bộ, ${pdfs.length} PDF đã xuất bản còn nguyên đầu tệp.`);
