#!/usr/bin/env node
/**
 * Canonical internal links. GitHub Pages serves every page at its folder URL
 * (`/newsletter/`) and answers `/newsletter` with a 301 redirect. The canonical
 * tags and the sitemap already use the folder form, so this rewrites the built
 * HTML, JSON-LD and llms files to match: internal links, structured-data URLs
 * and AI summaries all point straight at the URL that answers 200. No redirect
 * hops for crawlers, one URL per page.
 *
 * Runs after `astro build` and before `scripts/csp.mjs` (which hashes the inline
 * scripts, JSON-LD included). Only links to a page that exists in dist/ change.
 */
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const dist = join(import.meta.dirname, '..', 'dist');

// `href="/path"` or `https://sarveshtalele.org/path`, where the path has no file
// extension and no trailing slash, followed by a query, hash, quote or space.
const RE = /(href="|url=|https:\/\/sarveshtalele\.org)(\/[A-Za-z0-9/_-]*[A-Za-z0-9_-])(?=[?#"'\s)\]<>,\\]|$)/gm;

function* files(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (name === 'pagefind' || name === '_astro' || name === 'vendor') continue;
      yield* files(p);
    } else if (/\.(html|txt)$/.test(name)) yield p;
  }
}

const isPage = (path) => existsSync(join(dist, path, 'index.html'));
let changed = 0;
let links = 0;
for (const file of files(dist)) {
  const src = readFileSync(file, 'utf8');
  const out = src.replace(RE, (all, lead, path) => {
    if (!isPage(path)) return all;
    links++;
    return `${lead}${path}/`;
  });
  if (out !== src) {
    writeFileSync(file, out);
    changed++;
  }
}
console.log(
  `✔ Canonical links: ${links} internal links in ${changed} files now point at the folder URL (no redirects)`,
);
