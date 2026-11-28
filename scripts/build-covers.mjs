#!/usr/bin/env node
/**
 * Generates a cover for every newsletter article, in the site's deep-space style:
 * the article title, its first topic, my photo and "Sarvesh's AI Newsletter".
 *
 *   public/covers/<slug>.png        1920 × 1080 (LinkedIn article/newsletter cover; also the link preview)
 *   public/covers/<slug>-card.webp   960 × 540  (cards on the site)
 *
 * An article with its own `cover:` in frontmatter shows that image on the site
 * instead, but the generated file is still made so it can be used on LinkedIn.
 * Fonts are bundled (scripts/cover-fonts, SIL OFL) so covers look the same on
 * every machine, including GitHub Actions.
 */
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { parse } from 'yaml';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const fontDir = join(root, 'scripts/cover-fonts');

// Point fontconfig at the bundled fonts only, before sharp (and its fontconfig) loads.
const fcFile = join(tmpdir(), 'site-covers-fonts.conf');
writeFileSync(
  fcFile,
  `<?xml version="1.0"?><!DOCTYPE fontconfig SYSTEM "fonts.dtd"><fontconfig><dir>${fontDir}</dir><cachedir>${join(tmpdir(), 'site-covers-fc-cache')}</cachedir></fontconfig>`,
);
process.env.FONTCONFIG_FILE = fcFile;
const { default: sharp } = await import('sharp');

const W = 1920;
const H = 1080;
const nlDir = join(root, 'content/newsletter');
const outDir = join(root, 'public/covers');
mkdirSync(outDir, { recursive: true });

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Greedy word wrap, then shrink the font until the title fits in `maxLines`. */
function fitTitle(title, width, maxLines = 4) {
  for (const size of [104, 96, 88, 80, 72, 66, 60]) {
    const perLine = Math.floor(width / (size * 0.53));
    const lines = [];
    let line = '';
    for (const word of title.split(/\s+/)) {
      if (!line) line = word;
      else if ((line + ' ' + word).length <= perLine) line += ' ' + word;
      else {
        lines.push(line);
        line = word;
      }
    }
    if (line) lines.push(line);
    if (lines.length <= maxLines) return { size, lines };
  }
  return { size: 60, lines: [title.slice(0, 120)] };
}

let seed = 42;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const stars = Array.from({ length: 220 }, () => ({
  x: rnd() * W,
  y: rnd() * H,
  r: 0.6 + rnd() * 1.8,
  o: 0.25 + rnd() * 0.7,
}))
  .map((s) => `<circle cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" r="${s.r.toFixed(2)}" fill="#fff" opacity="${s.o.toFixed(2)}"/>`)
  .join('');

const photoPath = join(root, 'public/images/sarvesh-talele.webp');
const photo = existsSync(photoPath)
  ? `data:image/png;base64,${(await sharp(photoPath).resize(640, 640).png().toBuffer()).toString('base64')}`
  : null;

function coverSvg({ title, topic, newsletter, author }) {
  const { size, lines } = fitTitle(title, 1000);
  const lineH = Math.round(size * 1.12);
  const blockH = lines.length * lineH;
  const titleTop = 560 - blockH / 2 + size * 0.8;
  const tspans = lines
    .map((l, i) => `<tspan x="120" y="${Math.round(titleTop + i * lineH)}">${esc(l)}</tspan>`)
    .join('');
  const topicW = Math.max(160, topic.length * 21 + 64);
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0b1030"/><stop offset="0.55" stop-color="#070814"/><stop offset="1" stop-color="#05061a"/>
    </linearGradient>
    <radialGradient id="nebA" cx="0.78" cy="0.3" r="0.55"><stop offset="0" stop-color="#7b5cff" stop-opacity="0.55"/><stop offset="1" stop-color="#7b5cff" stop-opacity="0"/></radialGradient>
    <radialGradient id="nebB" cx="0.12" cy="0.95" r="0.5"><stop offset="0" stop-color="#4cc2ff" stop-opacity="0.22"/><stop offset="1" stop-color="#4cc2ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="planet" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stop-color="#c9b8ff"/><stop offset="0.55" stop-color="#5b3fd6"/><stop offset="1" stop-color="#1a1450"/></radialGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe2a8"/><stop offset="1" stop-color="#d9a24d"/></linearGradient>
    <clipPath id="ph"><circle cx="1480" cy="520" r="250"/></clipPath>
    <filter id="soft"><feGaussianBlur stdDeviation="30"/></filter>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#nebA)"/>
  <rect width="${W}" height="${H}" fill="url(#nebB)"/>
  ${stars}
  <!-- orbit and planet -->
  <ellipse cx="1480" cy="520" rx="420" ry="140" fill="none" stroke="#a48bff" stroke-opacity="0.35" stroke-width="2" transform="rotate(-18 1480 520)"/>
  <circle cx="1700" cy="980" r="210" fill="url(#planet)" opacity="0.9"/>
  <ellipse cx="1700" cy="980" rx="330" ry="60" fill="none" stroke="#f3c77a" stroke-opacity="0.7" stroke-width="6" transform="rotate(-14 1700 980)"/>
  <!-- photo -->
  <circle cx="1480" cy="520" r="290" fill="#7b5cff" opacity="0.35" filter="url(#soft)"/>
  ${photo ? `<image href="${photo}" xlink:href="${photo}" x="1230" y="270" width="500" height="500" clip-path="url(#ph)" preserveAspectRatio="xMidYMid slice"/>` : ''}
  <circle cx="1480" cy="520" r="250" fill="none" stroke="url(#gold)" stroke-width="8"/>
  <circle cx="1480" cy="520" r="266" fill="none" stroke="#070814" stroke-opacity="0.6" stroke-width="6"/>
  <circle cx="1872" cy="388" r="10" fill="#f3c77a"/>
  <!-- brand -->
  <text x="120" y="150" font-family="Inter" font-weight="600" font-size="34" letter-spacing="1" fill="#eef0ff">${esc(newsletter)}</text>
  <text x="120" y="196" font-family="Inter" font-weight="500" font-size="28" fill="#b8bce0">by ${esc(author)}</text>
  <!-- topic -->
  <rect x="120" y="${Math.round(titleTop - size - 70)}" width="${topicW}" height="54" rx="27" fill="#f3c77a" fill-opacity="0.14" stroke="#f3c77a" stroke-opacity="0.6" stroke-width="2"/>
  <text x="${120 + 32}" y="${Math.round(titleTop - size - 34)}" font-family="Inter" font-weight="600" font-size="26" letter-spacing="3" fill="#f3c77a">${esc(topic.toUpperCase())}</text>
  <!-- title -->
  <text font-family="Inter Display" font-weight="800" font-size="${size}" letter-spacing="-1.5" fill="#ffffff">${tspans}</text>
  <!-- footer -->
  <rect x="120" y="930" width="64" height="4" rx="2" fill="#f3c77a"/>
  <text x="120" y="985" font-family="Inter" font-weight="500" font-size="30" fill="#b8bce0">sarveshtalele.org/newsletter</text>
</svg>`;
}

function articles() {
  const out = [];
  for (const name of readdirSync(nlDir)) {
    if (name.startsWith('_') || name.startsWith('.') || name === 'README.md') continue;
    const p = join(nlDir, name);
    let file = null;
    let slug = name;
    if (statSync(p).isDirectory()) {
      file = ['index.md', 'index.mdx'].map((f) => join(p, f)).find(existsSync);
    } else if (/\.mdx?$/.test(name)) {
      file = p;
      slug = name.replace(/\.mdx?$/, '');
    }
    if (!file) continue;
    const m = readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!m) continue;
    out.push({ slug, data: parse(m[1]) ?? {} });
  }
  return out;
}

const profile = parse(readFileSync(join(root, 'content/profile/sarvesh.md'), 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);
let count = 0;
for (const { slug, data } of articles()) {
  if (!data.title) continue;
  const svg = coverSvg({
    title: data.coverTitle ?? data.title,
    topic: (data.tags ?? [])[0] ?? 'AI',
    newsletter: profile.newsletter?.name ?? 'Newsletter',
    author: profile.name,
  });
  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  writeFileSync(join(outDir, `${slug}.png`), png);
  await sharp(png).resize(960, 540).webp({ quality: 86 }).toFile(join(outDir, `${slug}-card.webp`));
  count++;
}
console.log(`✔ Generated ${count} newsletter cover${count === 1 ? '' : 's'} in public/covers/`);
