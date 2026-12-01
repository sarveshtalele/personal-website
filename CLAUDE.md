# CLAUDE.md

Guidance for AI coding agents (and humans) working on **sarveshtalele.org**.

## What this is

A static Astro 7 site deployed to GitHub Pages. **All content is Markdown/MDX in `content/`.** Pages, cards,
dashboards, newsletter pages and topic pages, newsletter covers, sitemap and search index are all generated from those
files at build time. The owner should only ever need to edit Markdown.

## Rules

1. **Never hard-code personal data in components.** Names, bios, socials, stats, skills, and quotes come from
   `content/profile/sarvesh.md` and `content/dashboard/metrics.md` via `src/lib/content.ts`.
2. **Every dashboard number must link to proof** (`proof:` field). Do not invent metrics. GitHub numbers are computed,
   never typed.
3. **No client-side API calls or third-party scripts.** GitHub data is fetched at build time
   (`scripts/fetch-github.mjs` → `src/data/github.json`). The CSP (`scripts/csp.mjs`) hashes inline scripts; adding
   an external script means updating the CSP deliberately.
4. **Links from content must be `https://`, `mailto:`, or start with `/`** (enforced by the `link` schema). External
   links use `target="_blank" rel="noopener noreferrer"`.
5. **Colours only via theme tokens** in `src/styles/global.css` (`--bg`, `--fg`, `--primary`, `--accent`, `--ion`, …).
   "Deep Space": the site is **dark** (`.dark` tokens: indigo void, starlight ink, gold `--primary`, nebula violet
   `--accent`). The light `:root` tokens are an optional **paper** mode readers can switch to on `/newsletter/*` only
   (`nl-theme` in localStorage, set by the head script in `BaseHead.astro`; dark is the default). System fonts only (newsletter body
   uses the system serif stack). Owner-requested motion: homepage voyage (`MissionScene.astro` + `src/scripts/mission-scene.ts`:
   first-person Three.js flight, one world per chapter, ends in open deep space, warp streaks; `MissionHUD.astro` cockpit
   frame and chapter rail; no readouts), hero without photo (`IntroHero.astro`; the photo is in the navbar), optional Web Audio soundtrack
   (`SoundToggle.astro` + `src/scripts/sound.ts`, **off by default, only starts from a tap**), newsletter path hero
   (anime-style sunset, curved shapes only: golden hour in paper mode, dusk in dark) with 3D step cards
   (`src/components/newsletter/PathSection.astro`), newsletter front page in three columns (side
   stories · centre story · Latest list), credential cards (`featured: true` in `credentials:` → large full-width card with the certificate image), core-stack machine (`StackMachine.astro`: CSS 3D layers from `skills:`, first group on top, named
   modules, data buses, explodes on scroll),
   ⌘K quick menu, card spotlight + tilt, magnetic buttons, back-to-top progress ring, heading wipe-ins. The word
   "Andromeda" is not used anywhere. Film-inspired moods only: never copy ships, characters, logos or music from films.
6. Shared component classes (`.card`, `.chip`, `.pill`, `.field`, `.btn-primary`, `.link-arrow`, `.verify-btn`) live in
   `@layer components` in `global.css` so Tailwind utilities can override them. Don't put shared classes in a single
   component's `<style is:global>`.
7. Animations must respect `prefers-reduced-motion` and must not hide content without JS (`.js [data-reveal]`).
8. Mobile first: test at 375px. No horizontal overflow (long slugs need `break-all`).
9. **Log every decision and action in `progress.md`** with a UTC timestamp, before and after the change:
   `[YYYY-MM-DD HH:MM UTC] TYPE — note` (TYPE = PLAN, DECISION, ACTION, DONE, ISSUE).
10. Commits are authored by the repo owner. Do not add AI co-author trailers. **`main` is protected: never push to it.**
    Work on a branch and open a pull request; the owner merges it (merging is the approval that publishes).
11. Never render the owner's email address anywhere on the site. Contact is Topmate + LinkedIn.
12. Decorative layers (SVG lines, blobs, glows) must be `pointer-events: none` so they never cover links.
13. Copy is first person, plain, and human (see `docs/UPDATING.md` → Writing style). Design rationale: `docs/DESIGN-PLAN.md`.
14. Scoped component `<style>` is unlayered: never set `display` there on elements that also use Tailwind
    responsive visibility (`hidden`, `lg:hidden`, `sm:inline-flex`), or the utilities stop working.

## Visual design and motion

Before creating product-style illustrations, animated diagrams, UI demos or motion graphics, read `.agents/skills/stageshow/SKILL.md`. Follow its site-adapted guidance for composition, story beats, timing, framing, loop continuity, reduced-motion fallback and rehearsal. Keep the site palette and system typography; do not add external fonts, runtime scripts or a client framework just to animate an illustration.

## Commands

```bash
pnpm dev               # generate covers, start dev server (drafts visible)
pnpm build             # full production build: data → validate → astro → CSP → pagefind
pnpm check:content     # validate newsletter images and dates, pinned repo names
pnpm check && pnpm lint
pnpm new:article "Title" --tags "MCP, Agents" # newsletter article scaffold
pnpm import:medium     # import Medium posts (RSS via playwright-core) → content/newsletter/<slug>/ (images as WebP)
pnpm optimize:images   # newsletter images → WebP ≤1200 px q78 (check:content fails on any image > 1 MB)
pnpm covers            # regenerate newsletter covers (public/covers/, git-ignored)
pnpm check:seo         # after a build: SEO gate (also runs at the end of pnpm build)
pnpm github:sync       # refresh src/data/github.json (GITHUB_TOKEN optional)
```

Node 24 (see `.nvmrc`; minimum 22.23.4), pnpm 11.

## Where things live

| Want to change…                                                                           | Edit                                                                                |
| ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Name, headline, hero label, quote, socials, skills, education, achievements, About story  | `content/profile/sarvesh.md`                                                        |
| Dashboard impact tiles and highlights                                                     | `content/dashboard/metrics.md`                                                      |
| Pinned / hidden repos, category filters, repo description overrides                       | `content/project-settings/projects.md`                                              |
| Newsletter articles (tag `Claude` → also on `/newsletter/claude`)                         | `content/newsletter/<slug>/index.md` + `images/` (owner guide: `HOW-TO-PUBLISH.md`) |
| Newsletter products (Topmate)                                                             | `content/products/products.md`                                                      |
| About page intro, highlights, recognition                                                 | `content/profile/sarvesh.md` → `about:`                                             |
| Notes (reading list on `/newsletter/notes`; newest one on the homepage; optional `image`) | `content/notes/notes.md` + `public/images/notes/`                                   |
| Podcasts and talks (YouTube ID)                                                           | `content/media/appearances.md`                                                      |
| Jobs                                                                                      | `content/experience/*.md`                                                           |
| Certifications (badge + verify link)                                                      | `content/certifications/*.md`                                                       |
| Papers                                                                                    | `content/publications/*.md`                                                         |
| Optional project case studies (`/projects/<id>`)                                          | `content/projects/*.mdx`                                                            |
| Nav links, analytics ID, Giscus                                                           | `src/lib/site.ts`                                                                   |

Owner-facing guides: `README.md` (the full step-by-step guide), `HOW-TO-PUBLISH.md`, `content/README.md`,
`docs/UPDATING.md`. Claude Prep (mock exam, question bank, PDFs) was removed; `/claude/*` redirects to `/newsletter/claude` (the Claude articles tab). The newsletter home shows articles only (no reading-list notes).
Article pages show no cover; cards use the article's `cover:` or the generated `/covers/<slug>-card.webp`. Keep it in sync when content files or fields change.

## Architecture

```
content/**.md(x) ──► content.config.ts (zod schemas) ──► src/lib/content.ts ──► pages/components
content/newsletter/* ──► scripts/build-covers.mjs ──► public/covers/<slug>.png (1920×1080) + <slug>-card.webp (git-ignored)
GitHub API ──► scripts/fetch-github.mjs ──► src/data/github.json (committed snapshot) ──► src/lib/github.ts
astro build ──► scripts/canonical-links.mjs (folder URLs) ──► scripts/csp.mjs (CSP meta) ──► pagefind (search index) ──► scripts/check-seo.mjs ──► dist/ ──► GitHub Pages ──► IndexNow
```

Pages: `/`, `/dashboard`, `/projects`, `/newsletter`, `/newsletter/archive`, `/newsletter/claude`, `/newsletter/notes`, `/newsletter/products`,
`/newsletter/about`,
`/newsletter/[slug]`, `/newsletter/topics/[topic]`, `/about`, `/experience`, `/certifications`, `/publications`,
`/contact`, `/search`, `/privacy`, `/404`.

## Performance (target: content on screen in ~0.3 s on a mid phone, clicks in ≤0.1 s)

- **Never hide above-the-fold content waiting for JS or a delay.** Scroll reveals are pure CSS (`[data-reveal]` uses
  `animation-timeline: view()` in `global.css`); elements already on screen render in their final state. No word-by-word
  or delayed entrance on the page's main heading/LCP element.
- **Instant navigation:** speculation rules in `BaseHead.astro` (prerender on hover/tap, homepage prefetch-only) plus a
  hover/touch fetch fallback for Safari/Firefox in `BaseLayout.astro`. Mark a link `data-no-prerender` to opt out.
- **No render-blocking requests:** CSS is inlined (`build.inlineStylesheets: 'always'`). Don't add global CSS imports for
  rare features: KaTeX loads only on articles with math (`/vendor/katex`, copied by `scripts/copy-vendor.mjs`).
- **Repeat visits:** `public/sw.js` (cache-first for `/_astro/*`, network-first for pages). Bump `VERSION` there if a
  caching change ever needs a clean slate.
- Heavy extras load after `load` + idle and are skipped on data-saver/slow connections (Three.js scene). Small images
  use `sarvesh-talele-96/192.webp`; keep `width`/`height` on every `<img>`.

## SEO and AI discoverability

`/llms.txt` and `/llms-full.txt` are generated (`src/lib/llms.ts`); don't add static copies to `public/`. JSON-LD lives in
`BaseHead.astro` (Person, WebSite, WebPage/ProfilePage/BlogPosting) plus page extras via the `jsonLd` prop (Blog on
`/newsletter`, ItemList on `/newsletter/notes`). The sitemap filter/lastmod is in `astro.config.mjs`. `scripts/check-seo.mjs`
must stay green (it also fails on internal links that would hit a redirect; `scripts/canonical-links.mjs` rewrites
`/page` → `/page/` after the build, so write links either way); every page needs one `<h1>`. Search-engine verification tokens go in `SEARCH_VERIFICATION`
(`src/lib/site.ts`). The IndexNow key file is `public/97c1bd9fdf300128b8fc84baea90ac05.txt`; keep it.

## Deploy

Merging a pull request into `main` → `.github/workflows/deploy.yml` builds and deploys. It also runs daily (03:17 UTC) so GitHub stars and
forks stay current. PRs run `ci.yml` (content validation, lint, type-check, build, audit) and CodeQL.
Both workflows cache Astro's optimised images (`node_modules/.astro/assets`) so build time stays flat as articles grow.
Image storage: newsletter images stay in git, optimised (`scripts/lib/tidy-markdown.mjs` → `IMAGE`); revisit an
external store (e.g. Cloudflare R2) only if the repository passes ~500 MB. Git LFS is ruled out (daily deploys would
exhaust its bandwidth).
