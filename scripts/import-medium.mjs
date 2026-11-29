#!/usr/bin/env node
/**
 * Import my Medium articles into the newsletter as Markdown.
 *
 *   pnpm import:medium                     new posts from my Medium RSS feed (the 10 latest)
 *   pnpm import:medium --force             re-import those posts, overwriting the folders
 *   pnpm import:medium --file post.html --url https://… --date 2026-03-11 [--tags "AI, Career"]
 *                                          one older post from saved HTML or Markdown
 *                                          (the feed only carries the latest 10)
 *   pnpm import:medium --firecrawl page.json [--tags "AI, Career"]
 *                                          one post from a saved Firecrawl scrape of the article
 *                                          page (JSON with `markdown` + `metadata`)
 *
 * Uses Playwright's HTTP client (playwright-core, no browser download) to read
 * Medium's official RSS feed at medium.com/feed/@<user>. Each post becomes
 * content/newsletter/<slug>/index.md with its images downloaded into images/,
 * the original publish date, tags from the Medium topics, and a `medium:` link
 * back to the original. Posts already imported (same `medium:` link or the
 * same folder) are skipped. Review the result, then open a pull request as
 * usual: nothing is published until the PR is merged.
 */
import { mkdirSync, writeFileSync, readFileSync, readdirSync, existsSync, rmSync } from 'node:fs';
import { join, extname } from 'node:path';
import { request } from 'playwright-core';
import TurndownService from 'turndown';
import YAML from 'yaml';
import sharp from 'sharp';
import { tidyMarkdown, IMAGE } from './lib/tidy-markdown.mjs';

const ROOT = join(import.meta.dirname, '..');
const OUT = join(ROOT, 'content', 'newsletter');
const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const opt = (name) => {
  const i = args.indexOf(`--${name}`);
  return i > -1 ? args[i + 1] : undefined;
};
const USER = opt('user') ?? 'sarveshtalele';

/* ---------- HTTP via Playwright (honours HTTPS_PROXY when set) ---------- */
function proxyFromEnv() {
  const raw = process.env.HTTPS_PROXY || process.env.https_proxy;
  if (!raw) return undefined;
  const u = new URL(raw);
  return {
    server: `${u.protocol}//${u.host}`,
    username: decodeURIComponent(u.username) || undefined,
    password: decodeURIComponent(u.password) || undefined,
  };
}
const http = await request.newContext({
  proxy: proxyFromEnv(),
  extraHTTPHeaders: { 'user-agent': 'sarveshtalele.org importer (+https://sarveshtalele.org)' },
});

/* ---------- Small helpers ---------- */
// `&amp;` is decoded last so "&amp;lt;" stays the literal text "&lt;".
const decode = (s) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&amp;/g, '&');
const tag = (xml, name) => decode(xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`))?.[1] ?? '').trim();
const tagsAll = (xml, name) =>
  [...xml.matchAll(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, 'g'))].map((m) => decode(m[1]).trim());
const text = (html) =>
  decode(html.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
const clip = (s, n) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[,;:.\s]+$/, '') + '…');

const WORDS = {
  ai: 'AI',
  'artificial-intelligence': 'AI',
  llm: 'LLM',
  llms: 'LLM',
  rag: 'RAG',
  mcp: 'MCP',
  chatgpt: 'ChatGPT',
  openai: 'OpenAI',
  'generative-ai': 'Generative AI',
  'machine-learning': 'Machine Learning',
  'prompt-engineering': 'Prompt Engineering',
  'vibe-coding': 'Vibe Coding',
  'claude-ai': 'Claude',
  api: 'API',
  jwt: 'JWT',
};
const titleCase = (slug) => WORDS[slug] ?? slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
function toTags(categories, title, body) {
  const out = [];
  if (/claude|anthropic/i.test(title) || categories.some((c) => /claude|anthropic/.test(c))) out.push('Claude');
  for (const c of categories) {
    const t = titleCase(c.toLowerCase());
    if (!out.includes(t)) out.push(t);
  }
  if (!out.length && /\bAI\b/.test(body)) out.push('AI');
  return out.slice(0, 4);
}
function slugFrom(url) {
  const last = new URL(url).pathname.split('/').filter(Boolean).pop() ?? 'article';
  const words = last
    .replace(/-[0-9a-f]{8,14}$/, '')
    .toLowerCase()
    .split('-');
  // Keep URLs readable: at most ~60 characters, never ending on a filler word.
  const filler = new Set([
    'a',
    'an',
    'the',
    'to',
    'of',
    'for',
    'and',
    'or',
    'in',
    'on',
    'my',
    'your',
    'it',
    'is',
    'here',
    'with',
    'into',
    'from',
    'that',
    'how',
  ]);
  while (words.join('-').length > 60) words.pop();
  while (words.length > 3 && filler.has(words.at(-1))) words.pop();
  return words.join('-');
}
function alreadyImported() {
  const seen = new Set();
  for (const d of readdirSync(OUT)) {
    const f = join(OUT, d, 'index.md');
    if (!existsSync(f)) continue;
    const m = readFileSync(f, 'utf8').match(/^medium:\s*(\S+)/m);
    if (m) seen.add(m[1].split('?')[0].replace(/^https:\/\/[^/]+/, ''));
  }
  return seen;
}
const pathOf = (url) => new URL(url).pathname.replace(/\/$/, '');
const postId = (url) => url.match(/([0-9a-f]{8,14})(?:[/?#]|$)/)?.[1];

/* ---------- HTML / Markdown → newsletter Markdown ---------- */
const norm = (s) =>
  text(s)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
/** Returns the article body without Medium's chrome, plus its subtitle. */
function cleanHtml(html, title) {
  let subtitle = '';
  let out = html
    // Medium's view-tracking pixel and the "originally published in" footer.
    .replace(/<img[^>]+medium\.com\/_\/stat[^>]*>/g, '')
    .replace(/<hr\s*\/?>\s*<p>\s*<a[^>]*>[\s\S]*?<\/a>\s*was originally published[\s\S]*?<\/p>\s*$/i, '')
    // "Follow me on Medium" calls to action.
    .replace(/<p>(?:(?!<\/p>)[\s\S])*?\b(?:Follow|follow)\b(?:(?!<\/p>)[\s\S])*?\bon Medium\b[\s\S]*?<\/p>/g, '');
  // The title repeated as the first heading (Medium's wording can differ slightly).
  const t = norm(title).slice(0, 24);
  out = out.replace(/^\s*<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/, (all, h) => {
    const n = norm(h);
    return n.startsWith(t) || t.startsWith(n.slice(0, 24)) ? '' : all;
  });
  // A subtitle straight after the title becomes the description.
  out = out.replace(/^\s*<h4[^>]*>([\s\S]*?)<\/h4>/, (_all, h) => {
    subtitle = text(h);
    return '';
  });
  return { body: out, subtitle };
}
function turndown(sourceUrl) {
  const td = new TurndownService({
    headingStyle: 'atx',
    codeBlockStyle: 'fenced',
    bulletListMarker: '-',
    emDelimiter: '*',
  });
  // Medium uses h3 for sections and h4 for sub-sections.
  td.addRule('h3', { filter: 'h3', replacement: (c) => `\n\n## ${c.trim()}\n\n` });
  td.addRule('h4', { filter: 'h4', replacement: (c) => `\n\n### ${c.trim()}\n\n` });
  td.addRule('pre', {
    filter: 'pre',
    replacement: (_c, node) => {
      // Read the text through the DOM (entities decoded, no tag stripping by regex).
      const textOf = (n) =>
        n.nodeType === 3 ? n.nodeValue : n.nodeName === 'BR' ? '\n' : [...n.childNodes].map(textOf).join('');
      const code = textOf(node);
      return `\n\n\`\`\`\n${code.replace(/\n+$/, '')}\n\`\`\`\n\n`;
    },
  });
  td.addRule('figure', {
    filter: 'figure',
    replacement: (_c, node) => {
      const img = node.querySelector('img');
      const cap = node.querySelector('figcaption')?.textContent?.trim() ?? '';
      if (!img) return '';
      const alt = (img.getAttribute('alt') || cap || 'Illustration').replace(/[[\]]/g, '');
      return `\n\n![${alt}](${img.getAttribute('src')})\n${cap ? `\n*${cap}*\n` : ''}\n`;
    },
  });
  td.addRule('iframe', {
    filter: 'iframe',
    replacement: () => `\n\n[See the embedded example in the original article](${sourceUrl})\n\n`,
  });
  return td;
}

async function downloadImages(md, dir) {
  const urls = [...new Set([...md.matchAll(/!\[[^\]]*\]\((https?:\/\/[^)\s]+)\)/g)].map((m) => m[1]))];
  if (!urls.length) return md;
  mkdirSync(join(dir, 'images'), { recursive: true });
  let n = 0;
  for (const url of urls) {
    // Medium serves resized images; ask for a sensible width.
    const src = url.replace(/\/v2\/resize:[^/]+\//, '/v2/resize:fit:1600/');
    try {
      const res = await http.get(src, { timeout: 30000 });
      if (!res.ok()) throw new Error(`HTTP ${res.status()}`);
      const type = (res.headers()['content-type'] ?? '').split(';')[0];
      const body = await res.body();
      // Keep the repo light: everything but GIFs becomes a WebP at most IMAGE.width wide.
      const gif = type === 'image/gif' || extname(new URL(url).pathname) === '.gif';
      const name = `${String(++n).padStart(2, '0')}${gif ? '.gif' : '.webp'}`;
      writeFileSync(
        join(dir, 'images', name),
        gif
          ? body
          : await sharp(body)
              .resize({ width: IMAGE.width, withoutEnlargement: true })
              .webp({ quality: IMAGE.quality })
              .toBuffer(),
      );
      md = md.split(url).join(`./images/${name}`);
    } catch (e) {
      console.warn(`  ⚠ image not downloaded (${e.message}): ${url}`);
    }
  }
  return md;
}

async function writeArticle({ title, url, date, categories = [], html, markdown, description, tagsOverride }) {
  const slug = slugFrom(url);
  const dir = join(OUT, slug);
  if (existsSync(dir)) {
    if (!flag('force')) return console.log(`• skip (exists): ${slug}`);
    rmSync(dir, { recursive: true, force: true });
  }
  let subtitle = '';
  let md = markdown;
  if (!md) {
    const clean = cleanHtml(html, title);
    subtitle = clean.subtitle;
    md = turndown(url).turndown(clean.body);
  }
  md = md
    .replace(/^#\s+.*\n+/, '') // a leading H1 title from saved Markdown
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  md = tidyMarkdown(md);
  mkdirSync(dir, { recursive: true });
  md = await downloadImages(md, dir);
  const plain = md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#*_>`]/g, '');
  const firstPara =
    plain
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .find((p) => p.length > 60) ?? title;
  // Emoji don't render on the generated covers.
  title = title
    .replace(/[\p{Extended_Pictographic}\uFE0F]/gu, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
  const fm = {
    title: clip(title, 140),
    description: clip((description || subtitle || firstPara).replace(/\s+/g, ' '), 200),
    pubDate: new Date(date).toISOString().slice(0, 10),
    tags: tagsOverride ?? toTags(categories, title, plain),
    medium: url.split('?')[0],
  };
  const body = `${md}\n\n---\n\n*Originally published on [Medium](${fm.medium}).*\n`;
  writeFileSync(join(dir, 'index.md'), `---\n${YAML.stringify(fm, { lineWidth: 0 })}---\n\n${body}`);
  console.log(`✔ ${fm.pubDate}  ${slug}`);
}

/* ---------- A rendered Medium page (e.g. a Firecrawl scrape) → article ---------- */
function fromMediumPage(json) {
  const meta = json.metadata ?? {};
  // Medium uses non-breaking spaces in its own UI text.
  let md = (json.markdown ?? '').replace(/\u00a0/g, ' ');
  const tags = [
    ...md.matchAll(/\[([^\]]+)\]\(https:\/\/medium\.com\/tag\/([a-z0-9-]+)\?source=post_page---header_tags/g),
  ].map((m) => m[2]);
  const title = (meta.ogTitle ?? meta['og:title'] ?? md.match(/^#\s+(.+)$/m)?.[1] ?? '').replace(/\*\*/g, '').trim();
  const subtitle = (meta.ogDescription ?? meta['og:description'] ?? '').trim();
  // The byline shows the original publish date; the metadata can carry a later re-publish date.
  const byline = md.match(/\d+ min read\s*\n\s*·\s*\n\s*([A-Z][a-z]{2} \d{1,2}, \d{4})/)?.[1];
  // Body starts after the byline's "Share" line and ends before the footer tags.
  const start = md.search(/\nShare\n/);
  if (start > -1) md = md.slice(start + 7);
  const end = md.search(/\n\[[^\]]+\]\(https:\/\/medium\.com\/tag\/[^)]*footer_tags/);
  if (end > -1) md = md.slice(0, end);
  // Publication footers ("A message from our Founder", "In Plain English").
  const pub = md.search(/\n#{1,3} (?:A message from our Founder|In Plain English)/);
  if (pub > -1) md = md.slice(0, pub);
  md = md
    .replace(/^Press enter or click to view image in full size\s*$/gm, '')
    .replace(/## Get [^\n]*stories in your inbox[\s\S]*?Remember me for faster sign in\n/, '')
    // Captions: a short line right after an image becomes its alt text and an italic caption.
    .replace(/!\[([^\]]*)\]\(([^)]+)\)\n\n([^\n!#>\-*\d[][^\n]{2,140})\n/g, (all, alt, src, cap) =>
      /[.:!?]\s*$/.test(cap) && cap.length > 90
        ? all
        : `![${alt || cap.replace(/[[\]]/g, '')}](${src})\n\n*${cap.trim()}*\n`,
    )
    // Medium link cards → plain links.
    .replace(/\[\*\*([^*]+?)\*\*\s*\\\\\n[\s\S]*?\]\((https?:[^)\s]+)\)/g, '[$1]($2)')
    .replace(/\?source=[^)\s]*/g, '')
    // Bold inside headings and escaped list numbers ("1\.").
    .replace(/^(#{2,4}\s+)\*\*(.+?)\*\*\s*$/gm, '$1$2')
    .replace(/^(#{2,4}\s+\d+)\\\./gm, '$1.')
    // Trailing "follow me" lines.
    .replace(
      /\n[^\n]*\b[Ff]ollow\b[^\n]*\b(?:on Medium|here on Medium|for (?:practical|more|additional))\b[^\n]*\n?/g,
      '\n',
    )
    .replace(/\n#{1,4}\s*_Follow me[^\n]*\n?/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return {
    title,
    subtitle,
    tags,
    date: byline ? `${byline} 12:00 UTC` : (meta['article:published_time'] ?? meta.publishedTime),
    url: (meta.ogUrl ?? meta['og:url'] ?? meta.url ?? '').split('?')[0],
    md,
  };
}

/* ---------- Run ---------- */
const seen = alreadyImported();
const file = opt('file');
const fc = opt('firecrawl');
if (fc) {
  const page = fromMediumPage(JSON.parse(readFileSync(fc, 'utf8')));
  if (!page.url || !page.date) throw new Error(`${fc}: no article URL or publish date in the metadata`);
  await writeArticle({
    title: opt('title') ?? page.title,
    url: page.url,
    date: opt('date') ?? page.date,
    categories: page.tags,
    markdown: page.md,
    description: opt('description') ?? page.subtitle,
    tagsOverride: opt('tags')
      ?.split(',')
      .map((t) => t.trim())
      .filter(Boolean),
  });
} else if (file) {
  const url = opt('url');
  const date = opt('date');
  if (!url || !date) throw new Error('--file needs --url and --date');
  const raw = readFileSync(file, 'utf8');
  const isHtml = /<\/(p|h[1-6]|figure|div)>/i.test(raw);
  const title =
    opt('title') ??
    (isHtml ? text(raw.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '') : raw.match(/^#\s+(.+)$/m)?.[1]?.trim()) ??
    slugFrom(url);
  const tagsOverride = opt('tags')
    ?.split(',')
    .map((t) => t.trim())
    .filter(Boolean);
  await writeArticle({
    title,
    url,
    date,
    html: isHtml ? raw.replace(/<h1[^>]*>[\s\S]*?<\/h1>/, '') : undefined,
    markdown: isHtml ? undefined : raw,
    description: opt('description'),
    tagsOverride,
  });
} else {
  const feedUrl = `https://medium.com/feed/@${USER}`;
  const res = await http.get(feedUrl, { timeout: 30000 });
  if (!res.ok()) throw new Error(`Could not read ${feedUrl}: HTTP ${res.status()}`);
  const xml = await res.text();
  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]);
  console.log(`Medium feed: ${items.length} posts`);
  for (const it of items) {
    const url = tag(it, 'link').split('?')[0];
    if (!flag('force') && (seen.has(pathOf(url)) || [...seen].some((p) => postId(p) === postId(url)))) {
      console.log(`• skip (imported): ${slugFrom(url)}`);
      continue;
    }
    await writeArticle({
      title: tag(it, 'title'),
      url,
      date: tag(it, 'pubDate'),
      categories: tagsAll(it, 'category'),
      html: tag(it, 'content:encoded'),
    });
  }
}
await http.dispose();
