#!/usr/bin/env node
/**
 * Shrink newsletter images in place: every PNG/JPG under content/newsletter/<article>/
 * becomes a WebP at most 1400 px wide (quality 82), and the article's links
 * (body and `cover:`) are updated to the new file names. GIFs and WebPs are left
 * alone. Safe to run any time; already-optimized images are skipped.
 *
 *   pnpm optimize:images            all articles
 *   pnpm optimize:images my-article only content/newsletter/my-article/
 *
 * The site already serves readers resized, modern images at build time; this
 * keeps the git repository small as the number of articles grows. The content
 * check (`pnpm check:content`, also run on every pull request) fails on any
 * newsletter image over 1 MB and tells you to run this.
 */
import { readdirSync, readFileSync, writeFileSync, statSync, existsSync, unlinkSync } from 'node:fs';
import { join, relative } from 'node:path';
import sharp from 'sharp';

const ROOT = join(import.meta.dirname, '..', 'content', 'newsletter');
const only = process.argv[2];
let saved = 0;
let count = 0;

function* imagesIn(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* imagesIn(p);
    else if (/\.(png|jpe?g)$/i.test(name)) yield p;
  }
}

for (const article of readdirSync(ROOT)) {
  if (article.startsWith('_') || (only && article !== only)) continue;
  const dir = join(ROOT, article);
  if (!statSync(dir).isDirectory()) continue;
  const mdFile = ['index.md', 'index.mdx'].map((f) => join(dir, f)).find(existsSync);
  if (!mdFile) continue;
  let text = readFileSync(mdFile, 'utf8');
  for (const img of imagesIn(dir)) {
    const before = statSync(img).size;
    const out = img.replace(/\.(png|jpe?g)$/i, '.webp');
    if (existsSync(out)) continue;
    await sharp(img).resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 82 }).toFile(out);
    const rel = './' + relative(dir, img).replace(/\\/g, '/');
    const relOut = rel.replace(/\.(png|jpe?g)$/i, '.webp');
    text = text.split(rel).join(relOut);
    unlinkSync(img);
    saved += before - statSync(out).size;
    count++;
  }
  writeFileSync(mdFile, text);
}
console.log(`✔ Optimized ${count} image(s), saved ${(saved / 1024 / 1024).toFixed(1)} MB`);
