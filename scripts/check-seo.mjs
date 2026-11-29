#!/usr/bin/env node
/**
 * SEO gate for the built site (runs at the end of `pnpm build`, so on every pull
 * request and every deploy). For every real page in dist/ it checks the things
 * search engines and AI assistants rely on, and that every newsletter article is
 * in the sitemap, in /llms.txt and /llms-full.txt, and has its generated cover.
 * Errors fail the build; warnings are printed.
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = join(import.meta.dirname, '..', 'dist');
const errors = [];
const warnings = [];

function* htmlFiles(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (name === 'pagefind' || name === '_astro') continue;
      yield* htmlFiles(p);
    } else if (name.endsWith('.html')) yield p;
  }
}

const attr = (html, re) => html.match(re)?.[1]?.trim() ?? '';
const sitemap = existsSync(join(dist, 'sitemap-0.xml')) ? readFileSync(join(dist, 'sitemap-0.xml'), 'utf8') : '';
const llms = existsSync(join(dist, 'llms.txt')) ? readFileSync(join(dist, 'llms.txt'), 'utf8') : '';
const llmsFull = existsSync(join(dist, 'llms-full.txt')) ? readFileSync(join(dist, 'llms-full.txt'), 'utf8') : '';
if (!sitemap) errors.push('sitemap-0.xml is missing');
if (!llms) errors.push('llms.txt is missing');
if (!llmsFull) errors.push('llms-full.txt is missing');

let pages = 0;
for (const file of htmlFiles(dist)) {
  const html = readFileSync(file, 'utf8');
  if (/http-equiv="refresh"/i.test(html)) continue; // redirect stub
  const path =
    '/' +
    relative(dist, file)
      .replace(/index\.html$/, '')
      .replace(/\\/g, '/');
  if (path.startsWith('/404')) continue;
  pages++;
  const where = path;
  const title = attr(html, /<title>([^<]*)<\/title>/i);
  const desc = attr(html, /<meta name="description" content="([^"]*)"/i);
  const canonical = attr(html, /<link rel="canonical" href="([^"]*)"/i);
  const ogImage = attr(html, /<meta property="og:image" content="([^"]*)"/i);
  const robots = attr(html, /<meta name="robots" content="([^"]*)"/i);
  const h1s = (html.match(/<h1[\s>]/gi) ?? []).length;

  if (!title) errors.push(`${where}: no <title>`);
  else if (title.length > 80) warnings.push(`${where}: title is ${title.length} characters (Google shows about 60)`);
  if (!desc) errors.push(`${where}: no meta description`);
  else if (desc.length < 50 || desc.length > 320)
    warnings.push(`${where}: description is ${desc.length} characters (aim for 50–160)`);
  if (!canonical) errors.push(`${where}: no canonical link`);
  if (!ogImage) errors.push(`${where}: no og:image (share preview)`);
  if (h1s === 0) errors.push(`${where}: no <h1> heading`);
  if (h1s > 1) warnings.push(`${where}: ${h1s} <h1> headings`);

  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (!blocks.length) errors.push(`${where}: no structured data (JSON-LD)`);
  for (const b of blocks) {
    try {
      JSON.parse(b[1]);
    } catch {
      errors.push(`${where}: invalid JSON-LD`);
    }
  }

  // Internal links must point at the URL that answers 200 (folder form), not a redirect.
  const redirecting = [...html.matchAll(/href="(\/[A-Za-z0-9/_-]*[A-Za-z0-9_-])(?=[?#"])/g)]
    .map((x) => x[1])
    .filter(
      (p) =>
        existsSync(join(dist, p, 'index.html')) &&
        !/http-equiv/i.test(readFileSync(join(dist, p, 'index.html'), 'utf8')),
    );
  if (redirecting.length)
    errors.push(`${where}: ${redirecting.length} internal links go through a redirect (e.g. ${redirecting[0]})`);

  const indexable = !/noindex/i.test(robots) && path !== '/search/';
  if (indexable && sitemap && !sitemap.includes(`<loc>https://sarveshtalele.org${path}</loc>`))
    errors.push(`${where}: missing from the sitemap`);

  // Newsletter articles: must be listed for AI assistants and have a cover.
  const m = path.match(/^\/newsletter\/([^/]+)\/$/);
  if (m && !['archive', 'claude', 'notes', 'products', 'about', 'topics'].includes(m[1])) {
    const url = `https://sarveshtalele.org/newsletter/${m[1]}`;
    if (!/"@type":"BlogPosting"/.test(html)) errors.push(`${where}: no BlogPosting structured data`);
    if (!llms.includes(url)) errors.push(`${where}: not listed in llms.txt`);
    if (!llmsFull.includes(`URL: ${url}`)) errors.push(`${where}: full text missing from llms-full.txt`);
    if (!existsSync(join(dist, 'covers', `${m[1]}.png`))) errors.push(`${where}: generated cover missing`);
  }
}

for (const w of warnings) console.warn(`⚠ SEO: ${w}`);
if (errors.length) {
  console.error(`✖ SEO check failed (${errors.length}):\n  ${errors.join('\n  ')}`);
  process.exit(1);
}
console.log(`✔ SEO check passed: ${pages} pages, sitemap, llms.txt and llms-full.txt are complete`);
