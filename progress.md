# Progress Log

Timestamped log of every decision and action on the site rebuild. Newest entries at the bottom.
Format: `[YYYY-MM-DD HH:MM UTC] TYPE — note` where TYPE is PLAN, DECISION, ACTION, DONE, or ISSUE.

## Session 1 — Full restructure

[2026-10-23 15:15 UTC] ACTION — Read repo: Astro 7 + Tailwind 4, GitHub Pages deploy, Claude pages (index, foundations, quiz, review), 360-question JSON in public/claude.
[2026-10-23 15:15 UTC] DECISION — User answers: questions as one MD per domain; blog seeded with "I Built a Financial AI That Refuses to Guess" as MDX with per-post image folder; stats from site MD + GitHub API; keep GitHub Pages.
[2026-10-23 15:15 UTC] DECISION — Frontend skill not used (user preference). No Claude co-author trailer on commits.
[2026-10-23 15:17 UTC] ACTION — Fetched 52 public repos via GitHub MCP (top: claude-architect-exam-guide ★180/⑂82). Scraped live site structure. Medium image CDN blocked by sandbox proxy → blog images will be original SVG illustrations in the post folder.
[2026-10-23 15:17 UTC] ISSUE — Local git identity was "Claude <noreply@anthropic.com>". Set repo-local identity to Sarvesh Talele <talelesarvesh@gmail.com>. Existing history already authored by Sarvesh (verified), nothing to rewrite.
[2026-10-23 15:17 UTC] ACTION — pnpm install OK, baseline build OK. Added @fontsource/cormorant-garamond (serif display).

### Plan
[2026-10-23 15:17 UTC] PLAN — Information architecture:
  - / (landing): animated hero (Philosopher · AI Engineer · Traveller), proof strip, dashboard preview, pinned work, latest blogs, Claude, timeline, contact.
  - /dashboard: evidence-backed stats (every number links to proof), GitHub live stats, credentials with official verify badges.
  - /projects: all repos (build-time snapshot + live refresh), pinned via MD, filter by category/language, sort by stars/forks/updated/name, search.
  - /blog + /blog/[slug] + /blog/tags/[tag]: MDX posts, each in its own folder with images; cards with title + description; tag filter + search.
  - /claude hub, /claude/foundations, /claude/quiz (mock), /claude/review (360): questions live in src/content/claude/questions/domain-N.md, compiled by scripts/build-claude-data.mjs.
  - /about, /experience, /certifications, /publications, /contact, /privacy, /search kept and retuned.
[2026-10-23 15:17 UTC] PLAN — Editable content all in src/content/**/*.md(x): profile, dashboard, projects settings, blog, claude questions/exam, experience, certifications, publications, travel.
[2026-10-23 15:17 UTC] PLAN — Theme: cream/parchment + espresso/cocoa brown + muted gold (light); espresso/walnut + champagne gold (dark). Cormorant Garamond display + Inter body.
[2026-10-23 15:17 UTC] PLAN — Security: strict CSP meta, referrer policy, no unescaped innerHTML of content, validated content schemas, Dependabot, CodeQL, CI checks, SECURITY.md.
[2026-10-23 15:19 UTC] DONE — Task 1: 360 questions migrated to src/content/claude/questions/domain-{1..5}.md (task statements + questions). scripts/build-claude-data.mjs compiles + validates → public/claude/**.json. Round-trip verified byte-equal to original JSON (360 review, 30 concepts, 60 mock).
[2026-10-23 15:25 UTC] ACTION — New content collections (profile, dashboard, projectSettings, blog, travel, claudeExams) with link-safety validation. Profile/dashboard/projects/exam MD files written.
[2026-10-23 15:25 UTC] ACTION — scripts/fetch-github.mjs (build-time GitHub sync, token optional, falls back to committed snapshot src/data/github.json seeded with 52 repos via MCP).
[2026-10-23 15:25 UTC] ACTION — Theme rewrite (global.css): cream/espresso/gold tokens, Cormorant Garamond display, gilded cards, scroll reveal, marquee, reduced-motion support. New Navbar, Footer, Section, Button, PageLayout, BaseHead (JSON-LD from profile MD).
[2026-10-23 15:25 UTC] ACTION — Hero: constellation canvas (pauses off-screen), masked headline reveal, persona rotator, arched portrait with orbit rings + rotating SVG text ring.
[2026-10-23 15:25 UTC] DECISION — GitHub data is build-time only (no client API calls) → no rate limits for visitors and a tighter CSP. Daily scheduled rebuild keeps stars/forks fresh.
[2026-10-23 15:25 UTC] DECISION — Not using Astro security.csp: it always emits style hashes, which disables 'unsafe-inline' and breaks Shiki's inline-styled code blocks. Instead scripts/csp.mjs runs post-build, SHA-256 hashes every inline script per page, and injects a strict CSP meta (no unsafe-inline scripts, object-src none, base-uri self).
[2026-10-23 15:48 UTC] ACTION — Pages: landing (hero, credential marquee, impact grid, quote interlude, pinned repos, journal, Claude, journey, CTA), /dashboard, /projects (filter/sort/search/pinned, URL-synced), /blog + /blog/[slug] + /blog/tags/[tag] + /rss.xml, /claude hub + /claude/[exam] (from exams/*.md), quiz/review rethemed on site tokens, about/experience/certs/publications/contact/privacy/404/search refreshed.
[2026-10-23 15:48 UTC] ACTION — Blog post "I Built a Financial AI That Refuses to Guess" as MDX with its own images/ folder (cover, architecture, meta-advisor SVGs). Draft template at src/content/blog/_template. scripts/new-blog.mjs scaffolds posts.
[2026-10-23 15:48 UTC] ACTION — Removed every "Download resume" button and public/resume.pdf. Old live-API components (GitHubRepoExplorer, SpaceDashboard, StatsDashboard, PublicationCard, PrevNext) deleted.
[2026-10-23 15:48 UTC] ISSUE — Browser QA (Playwright, 16 pages × light/dark × desktop/375px): fixed 210px mobile overflow on /projects (long repo slug), hero headline too wide, text ring overlapping portrait, shared CSS classes only loading with their component, unlayered .field padding beating Tailwind utilities (moved shared classes into @layer components), missing spaces before inline <strong>/<em>.
[2026-10-23 15:48 UTC] DONE — Browser QA clean: no page errors, no CSP violations, no horizontal overflow. Only failures are shields.io badge images blocked by the sandbox proxy (they load in production). Quiz practice flow + review (360 rendered) verified.
[2026-10-23 15:59 UTC] ISSUE — pnpm audit: 1 critical (Astro <7.2.8 RCE via AVIF optimisation) + 29 high transitive. Ran pnpm update within semver ranges → only 1 low remains. Astro 7.4.2 needs Node ≥22.23.4: engines + .nvmrc updated; CI uses latest Node 22.
[2026-10-23 15:59 UTC] ACTION — Repo setup: CI (content validation, lint, astro check, build, audit), CodeQL, Dependabot, CODEOWNERS, PR template, issue forms (bug, exam-question correction), SECURITY.md, daily scheduled deploy for fresh GitHub stats.
[2026-10-23 15:59 UTC] ACTION — Docs: CLAUDE.md (agent rules + where-to-edit map), README rewrite, src/content/claude/README.md (question format), llms.txt refresh, regenerated og-home.png from the new hero.
[2026-10-23 15:59 UTC] DONE — Final verification: pnpm check:content ✔, pnpm build ✔ (22 pages, CSP on all), astro check 0 errors/0 warnings, eslint clean, Playwright QA clean on light/dark × desktop/mobile.

### Open items for the owner
- Medium images could not be downloaded from the sandbox; the post uses original SVG illustrations. Drop the Medium screenshots into src/content/blog/i-built-a-financial-ai-that-refuses-to-guess/images/ and reference them if preferred.
- LinkedIn is login-walled; dashboard numbers come from the experience MD. Edit src/content/dashboard/metrics.md to add LinkedIn-only facts (each with a proof link).
- Travel notes: copy src/content/travel/_example.md to add real places; the landing "Traveller's notebook" appears automatically.
- Repo About/topics on GitHub (description, website, topics) must be set in the GitHub UI.
[2026-10-23 15:59 UTC] DONE — Committed as Sarvesh Talele (no co-author trailer) and pushed to claude/blissful-clarke-6s5lv2.

## Session 2 — Remove travel section, docs, deploy

[2026-10-23 16:12 UTC] PLAN — User: live site unchanged (branch never merged). Remove travel collection/section (traveller stays as a theme persona only), use shields.io badges, write a detailed when-to-update guide, set GitHub repo description + website, push to main and deploy.
[2026-10-23 16:21 UTC] ACTION — Removed travel collection, landing 'Traveller's notebook' and the Travel blog category; Traveller remains a theme persona only. README badges all on shields.io. Added docs/UPDATING.md (event → file → effect guide, field reference, theme, badges, cadence).
[2026-10-23 16:21 UTC] ISSUE — Setting repo description/homepage/topics via API refused: sandbox proxy blocks repository-settings writes. Owner sets them in GitHub UI (About → gear).
[2026-10-23 16:21 UTC] DONE — build ✔, astro check 0/0, eslint clean, Playwright QA clean.
[2026-10-23 16:22 UTC] ISSUE — First deploy on main failed: (1) runner Node 22.23.3 < Astro 7.4.2 minimum 22.23.4, (2) snapshot from authenticated MCP search contained 16 private repos, so pinned 'knowyourtokens' wasn't in the public API result.
[2026-10-23 16:22 UTC] ACTION — Workflows → Node 24 (.nvmrc 24). Removed private repos from src/data/github.json and their overrides; pinned linkedin-content-skill instead. Unknown pinned/hidden names now warn instead of failing the deploy.
[2026-10-23 16:24 UTC] DONE — Deploy run 39986285284 succeeded; live sarveshtalele.org verified serving the new site (live GitHub sync: 37 public repos, 236 stars). No travel section.

## Session 3 — Apple-style simplification

[2026-10-23 16:31 UTC] PLAN — User: remove persona cards + rotator (only AI Engineer), restore hero quote, no ring/orbit animation on photo, remove RSS button, replace fonts with smooth system (SF) font, photo instead of ST monogram, fix burger menu, 'Claude Prep' name, tags without #, remove email everywhere, add Home to nav, calmer Apple-style design.
[2026-10-23 16:31 UTC] ISSUE — Burger root cause: Navbar's scoped .icon-btn{display:inline-flex} is unlayered CSS, so it beats Tailwind's lg:hidden / hidden sm:inline-flex utilities (burger shown on desktop where the menu itself is lg:hidden; GitHub/LinkedIn icons shown on mobile).
[2026-10-23 16:39 UTC] ACTION — Apple-style pass: system font stack (removed Inter + Cormorant packages), centered hero with static round photo, heroLabel 'AI Engineer', Dostoevsky quote restored under headline; removed persona cards/rotator, constellation canvas, orbit/ring animation, grain + drifting background, gold sheen, gilded borders, marquee (now static credential chips), quote carousel; solid primary buttons; light CTA card.
[2026-10-23 16:39 UTC] ACTION — Navbar: profile photo replaces ST monogram, Home added, 'Claude Prep' label/title/crumbs; burger fixed by moving display to Tailwind utilities. Blog: RSS button removed, tags shown without '#'. Email removed from footer, CTA, contact, privacy, profile schema; SECURITY.md uses GitHub private reporting.
[2026-10-23 16:39 UTC] DONE — build ✔, astro check 0/0, eslint clean, Playwright QA clean; burger verified on 390px (opens, navigates, Esc closes) and hidden at 1440px.
[2026-10-23 16:41 UTC] ISSUE — Live check: '5 domains and30' (prettier wrapped text before an expression). Fixed with explicit {' '}. Deploy 39988630658 succeeded, Apple-style site verified live.

## Session 4 — Hero from Behance reference

[2026-10-23 17:34 UTC] ISSUE — Could not view the reference (behance.net/gallery/249893745): Behance/Vimeo CDNs blocked by the sandbox proxy; scraper returns only OCR text (About page, film poster), no layout. Asked owner for a screenshot of the hero instead of guessing.
[2026-10-23 17:38 UTC] PLAN — Owner shared the reference (fanned rounded cards on a rotating arc over a dashed 'PORTFOLIO · ME' ring). Build CardFanHero (data-driven cards: B&W photo, Claude badge, pinned repos, blog cover, stats, exam) + IntroHero (rounded rectangle: quote left with word reveal, photo right with line-draw + floating chips). Owner explicitly asked for motion graphics, so CLAUDE.md rule 5 is relaxed accordingly (still reduced-motion safe).
[2026-10-23 17:45 UTC] ACTION — Replaced Hero with CardFanHero (rotating card deck on an arc, dashed ring with counter-rotating text, ▲ ME link, staggered deal-in, pointer parallax, hover pause) and IntroHero (rounded rectangle: word-by-word quote reveal left; photo right with self-drawing SVG lines, drifting blobs, floating proof chips). All cards data-driven. Docs + CLAUDE.md rule 5 updated.
[2026-10-23 17:45 UTC] DONE — build ✔, astro check 0/0, eslint clean, Playwright QA clean (16 pages × light/dark × desktop/mobile), no horizontal overflow.
[2026-10-23 17:46 UTC] DONE — Deploy 39997718483 succeeded; card-fan hero + intro rectangle verified live on sarveshtalele.org.

## Session 5 — Rectangle hero only + more motion

[2026-10-23 18:02 UTC] PLAN — Owner: remove card-fan hero, keep only the rectangle hero (now first on the page), add a Blog button to it, add more motion graphics site-wide (animated hero border, skills marquee, card spotlight + tilt, stronger heading reveals). All reduced-motion safe.
[2026-10-23 18:04 UTC] ACTION — Removed CardFanHero; IntroHero is now the hero (h1 headline, Blog button, rotating conic gradient border). Added SkillsMarquee (two counter-scrolling rows), pointer spotlight + 3D tilt on all .card-hover cards, section-title wipe-in. Docs updated.
[2026-10-23 18:04 UTC] DONE — build ✔, astro check 0/0, eslint clean, browser QA: no errors, no overflow at 390/1440.
[2026-10-23 18:05 UTC] DONE — Deploy 40000262502 succeeded; live site verified: rectangle hero first, Read the blog button present, card deck gone.

## Session 6 — More interactivity, same hero

[2026-10-23 18:24 UTC] DECISION — 'keep layout same as it was at start' read as: keep the current hero layout/colours/styling unchanged; send owner a dark-mode hero screenshot.
[2026-10-23 18:24 UTC] PLAN — Add: hero pointer parallax (photo tilt, chips drift), sticky scroll-story 'How I work' (steps from profile MD `approach:`), ⌘K quick menu (pages, projects, posts), circular view-transition theme toggle, magnetic primary buttons, back-to-top progress ring. All reduced-motion safe.
[2026-10-23 18:31 UTC] ACTION — Hero layout/colours unchanged; added pointer parallax (photo tilt, chips drift via independent translate). New: ScrollStory (approach: in profile MD), CommandMenu (⌘K/Ctrl+K, dialog, keyboard nav, search hand-off with ?q=), BackToTop progress ring, magnetic .btn-primary, circular View Transition theme toggle. Fixed: cmdk input double focus ring; back-to-top icon rotated by ring CSS.
[2026-10-23 18:31 UTC] DONE — build ✔, astro check 0/0, eslint clean; Playwright: palette opens + filters, all 4 story steps activate, back-to-top scrolls to 0, theme toggles, no errors, no overflow. Sent owner dark-mode hero screenshots (desktop + mobile).
[2026-10-23 18:33 UTC] DONE — Deploy 40003997784 succeeded; live site verified (How I work section + quick menu present).

## Session 7 — Unboxed hero (original layout)

[2026-10-23 18:34 UTC] PLAN — Owner: hero must not be inside a rectangle; keep the original site's hero format (left: role, big headline, tagline, quote, buttons; right: photo + social icons). Keep motion (word reveal, line draw, blobs, chips, parallax). Send light + dark screenshots.
[2026-10-23 18:36 UTC] ACTION — Hero un-boxed back to the original layout: left role/headline/tagline/quote (word reveal)/buttons incl. blog; right photo (4:5, parallax tilt) with line-draw, blobs, chips outside the photo edges, social icons below; mobile stacks photo on top as originally. Removed rotating border box. Docs updated.
[2026-10-23 18:36 UTC] DONE — build ✔, check 0/0, lint clean, no errors/overflow light+dark × desktop/mobile.
[2026-10-23 18:37 UTC] DONE — Deploy 40004645384: completed success.

## Session 8 — Hero chips

[2026-10-23 18:38 UTC] PLAN — Owner: remove '50K+ req/day' hero chip; add 'AI Security', 'Harness Engineering' (third item truncated 'l…', will ask). Make hero chips data-driven via heroChips: in profile MD.
[2026-10-23 18:40 UTC] PLAN — Updated request: chips = Claude Certified, GitHub stars, AI Security, Harness Engineering, Azure Cloud (data-driven heroChips); quote becomes the big heading, 'Simple problems…' line goes below in the quote's old place; buttons = Read the blog + Explore projects only; 'How I work' becomes sticky stacking cards that scale/fade as the next one slides over (mobile-friendly).
[2026-10-23 18:47 UTC] ACTION — Hero: quote is now the h1 (word reveal), 'Simple problems…' line below it, buttons = Read the blog (primary) + Explore projects; '50K+ req/day' chip removed; chips from new heroChips: field (AI Security, Harness Engineering, Azure Cloud) with auto icons. 'How I work' rebuilt as sticky stacking cards (scale/dim as the next card slides over; works on touch). Step 4 copy no longer cites 50K+. Docs updated.
[2026-10-23 18:47 UTC] DONE — build ✔, check 0/0, lint clean, Playwright QA clean (all pages, light/dark, desktop/mobile).
[2026-10-23 18:47 UTC] DONE — Deploy 40006136819: completed success.

## Session 9 — Full audit, design plan, human copy

[2026-10-23 18:56 UTC] PLAN — Owner: credential cards with badges+links; fix social links; replace skills marquee (duplicates/cut-off words) with a creative skills display; How I work numbers not visible; remove shields badges on dashboard; make review page controls (filter/test mode/count) prominent and organise the page; human copy; full multi-device audit and fix; design plan from design-thinking frameworks. Order: audit → plan doc → fixes → re-test → deploy.
[2026-10-23 19:01 UTC] ACTION — Fix: hero social links were covered by the decorative SVG lines (audit: elementFromPoint hit svg). Lines/blobs now pointer-events:none; social links z-index 3.
[2026-10-23 19:27 UTC] ACTION — Design plan written (docs/DESIGN-PLAN.md: d.school design thinking, Apple HIG clarity/deference/depth, Rams, Gestalt, Hick/Fitts). Figma/Canva MCPs failed to connect, so plan lives in repo.
[2026-10-23 19:27 UTC] ACTION — Credential chips → CredentialCards (badge/icon, note, Verify link; credentials schema gained badge/note). Skills marquee (duplicated, cut-off words) → SkillsBento on Home/About/Dashboard; SkillsDashboard + SkillsMarquee removed. How I work numbers moved to top-right in solid gradient (were hidden under the next stacked card); glow toned down. Dashboard shields badges removed. Review page: stats pills, sticky control bar (large search with clear button, real switch for test mode, count pill, domain jump chips), TOC hidden below 1024px, anchor/scrollspy offsets updated. Copy rewritten in plain first person across profile, dashboard, landing sections, page descriptions.
[2026-10-23 19:27 UTC] DONE — Audit (21 pages × 375/820/1440 × light/dark): 0 broken links/images, 0 JS errors, 0 overflow; remaining 'blocked' hits are sidebar-internal-scroll false positives. Interaction tests: palette, stacking, numbers visible, social links clickable, back-to-top, theme toggle, quiz practice flow, review 360 rendered.
[2026-10-23 19:28 UTC] DONE — Deploy 40011504130 succeeded; live page verified (credential cards, toolbox, new copy, no email).

## Session — Stageshow motion visual for the engineering apprenticeship article

[2026-11-04 16:33 UTC] PLAN — Integrate the Stageshow workflow from benjitaylor/skills into this Astro site as a repo-local agent skill; create a story-led animation for the AI engineering apprenticeship article; keep the implementation aligned with the site palette, local asset pipeline and reduced-motion support.
[2026-11-04 16:34 UTC] DECISION — Use a site-adapted skill guide rather than copying the complete upstream React kit into this static Astro project. The guide links to the upstream skill and records the composition, motion, framing and rehearsal rules needed for future work.
[2026-11-04 16:35 UTC] ACTION — Create a 12-second visual story: junior task → delegate to agent → repository inspection / implementation / tests → pull request ready → interrupted practice step → apprenticeship question. The loop resets under an opaque veil; the reduced-motion media query shows the completed, question-led frame.
[2026-11-04 16:36 UTC] ACTION — Add the article, accessible cover and motion graphic to the existing MDX blog collection. Update CLAUDE.md and add AGENTS.md guidance so coding agents can discover the Stageshow playbook.

[2026-11-04 16:39 UTC] ACTION — Open PR #20 against main with the article, cover, animated SVG and repo-local Stageshow guidance: https://github.com/sarveshtalele/personal-website/pull/20.
[2026-11-04 16:39 UTC] DONE — PR is open and mergeable. Initial CI content validation, lint, type-check, build and dependency audit passed; CodeQL analysis completed successfully. Final CI reruns after the progress-log update.
[2026-11-04 16:39 UTC] DONE — Exported a companion 720 × 405 GIF at 6fps (12 seconds) for download and reuse. The blog embeds the SVG animation to retain vector sharpness and a reduced-motion static state.
## Session 10 — Newsletter, story page, PDF, references (planning)

[2026-11-28 13:45 UTC] ACTION — Inspected upload: claude-cert-guide.zip (MDX guide ~2.8k words, 8 screenshots, cover, LinkedIn companion post) extracted to scratchpad; Guinness certificate photo received.
[2026-11-28 13:45 UTC] PLAN — Owner asked to brainstorm, plan, and ask clarifying questions before building. Drafted plan; asking 4 questions (story page placement, subscribe method, PDF edition, content folder location).
[2026-11-28 13:52 UTC] DECISION — Owner answers: 3D story replaces homepage; site is standalone newsletter hub + Follow on LinkedIn; both PDF editions; top-level content/ folder. Plan saved to docs/PLAN-2026-11.md.
[2026-11-28 13:52 UTC] ACTION — Phase 1: moving src/content → content/.
[2026-11-28 13:56 UTC] ACTION — Phase 2+3: Blog → Newsletter (collection, /newsletter archive with masthead, topic filters, search, lead issue; /newsletter/<slug> reading layout with TOC, share, Discuss on LinkedIn, newsletter card, prev/next; topic pages; RSS as issues; old /blog URLs redirect). Removed 'I Built a Financial AI…'; added the certification guide as Issue #1 with cover + 7 screenshots. Follow on LinkedIn component. /references page from content/references/links.md with source/topic filters + search (seeded with the Medium article and arXiv paper).
[2026-11-28 13:59 UTC] ACTION — Phase 4: scripts/build-claude-pdf.mjs (pdfkit + embedded DejaVu for →/≥) renders Study (148 pp) and Practice (181 pp) editions from the compiled question JSON: cover, contents with page numbers (two-pass), bookmarks, how-to, domain/task sections, verbatim text with inline code/bold/italic, footers. scripts/verify-claude-pdf.mjs re-reads both with pdf.js and checks all 360 IDs, stems, 4 options, explanations, and correct answers (study: 'Answer: X'; practice: key). Fixed footer page-spill bug found by the verifier (442→148 pages). Both run in prepare:data; download cards on /claude and /claude/review.
[2026-11-28 14:00 UTC] ACTION — Phase 6: removed 50K+ tile from dashboard metrics (experience bullet untouched). Guinness certificate photo saved (webp 1600px) + seal crop as badge; credentials gained image/imageAlt; CredentialCards shows 'View certificate' lightbox (dialog); About shows the certificate under Achievements.

## Session 11 — Podcast + 3D story homepage

[2026-11-28 17:01 UTC] PLAN — Owner: proceed; add podcast (youtu.be/ke1gVk8Ksno) with thumbnail on references + homepage. Video: 'Mechanical Engineer to AI Engineer: How Sarvesh Cleared 2 Claude Certifications', Enqurious TV, host Mansi Mutreja, 2026-09-02 (via Firecrawl; i.ytimg.com blocked from sandbox so the thumbnail is hot-linked from YouTube's CDN, allowed by img-src https:).
[2026-11-28 17:09 UTC] ACTION — Phase 5: homepage is now the 'Mission Log' 3D story. mission-scene.ts (three 0.187, lazy-loaded after load/idle): 3-layer round starfield tunnel, one canvas-textured planet per chapter (rings/halos), primitive-built ship with engine glow + trail, nebula sprites, shooting stars, CatmullRom camera path driven by scroll (smoothed), pointer parallax, theme-aware (dawn vs deep space), mobile quality tier, pauses when hidden, reduced-motion renders static frames, CSS sky fallback without WebGL. 11 chapters (Launch→Contact) incl. new 'On air' podcast chapter; MissionHUD rail + current-chapter pill; readability veil per chapter. Fixed: square stars → round sprite texture; ship moved clear of text; veil overflow clipped; pill hidden over hero.
[2026-11-28 17:09 UTC] DONE — WebGL verified in headless Chromium (SwiftShader) light/dark, 1440 + 390: renders, no errors, no overflow, HUD tracks chapters.
[2026-11-28 17:12 UTC] DONE — Publishing workflow: scripts/new-issue.mjs (pnpm new:issue), HOW-TO-PUBLISH.md, content/README.md; README, CLAUDE.md, docs/UPDATING.md, llms.txt, PR template and CI labels updated for newsletter/references/media/PDFs/Mission Log.
[2026-11-28 17:15 UTC] DECISION — Merged owner commits from main: kept AGENTS.md, .agents/skills/stageshow, CLAUDE.md motion note. Removed src/content/blog/how-to-register-claude-certification-exam (duplicate of newsletter issue how-to-register-for-a-claude-certification-exam; blog collection no longer exists; its cover was a .b64 text file).
[2026-11-28 17:50 UTC] PLAN — Andromeda Voyage redesign approved (plan artifact v2 + Pathly-style path section): dark-only Andromeda theme, cockpit voyage homepage w/o photo, sound off by default, Sarvesh's AI Newsletter (night hero, path section tied to Topmate, essos layout, products, light paper default), metrics: remove 50K/100+/45%, add 25+ skills (devcrew), 100+ MCP tools; RSS removed.
[2026-11-28 18:12 UTC] DONE — Andromeda Voyage built: dark-only tokens + newsletter paper mode; Sarvesh's AI Newsletter (NightScene hero w/ photo + SVG wordmark, PathSection tied to Topmate products, essos-style home, archive w/ search/multi-topic/sort/year/view/pagination, products from content/products/products.md, about, Substack-style article page); first-person voyage scene (11 worlds, fog, warp streaks, procedural Andromeda 60k/16k particles), cockpit HUD readouts, Web Audio soundtrack off by default; hero without photo; ST emblem in navbar; pnpm new:article; docs updated. Audit: 20 pages x 375/820/1440 (+ newsletter dark) — 0 overflow, 0 JS errors.
[2026-11-28 18:57 UTC] PLAN — Round 3 approved (plan v3): navbar photo, remove hero status line + all Andromeda mentions (deep-space ending, mission-progress readout), remove /references (→ /newsletter/notes), new About text (no 50K/100+/45%), newsletter rebuilt (path hero with 3D cards, organised Substack home, Notes reading list, dark default), CSS 3D + SVG diagrams for How I build AI systems, PR-only guardrail (ruleset steps + CI + template). Delivered as a PR.
[2026-11-28 19:05 UTC] DONE — Round 3 built: navbar photo; hero status line and every 'Andromeda' mention removed (scene ends in deep space; readout = mission %); /references removed → /newsletter/notes (content/notes/notes.md); About intro/highlights/recognition from profile.about (no 50K/100+/45%); newsletter: night hero/NightScene deleted, PathSection is the hero (photo, title, Follow, 3D tilt cards, drawn trail), compact masthead, Notes tab, dark default; ExplodedStack CSS-3D diagrams from approach[].diagram; PR-only guardrail docs (HOW-TO-PUBLISH ruleset steps, PR template); docs synced.
[2026-11-28 19:34 UTC] ISSUE — Results counter on Notes/Archive used data-count, which the global count-up animates (live showed '-11 notes'). Renamed to data-results.
[2026-11-28 19:50 UTC] PLAN — Round 4: delete Claude Prep (pages, 360 Qs, PDFs, scripts; /claude/* → /newsletter), path step 2 = podcast, step 3 = Topmate profile, remove bundle, notes without filters, image-on-top cards everywhere, no cover inside articles, auto-generated 1920×1080 deep-space covers (title, topic, photo, newsletter name) replacing the orange cover, README as full owner guide.
[2026-11-29 00:29 UTC] DONE — Round 4 built: Claude Prep deleted (/claude/* → /newsletter), generated 1920×1080 covers (bundled Inter, sharp), cards image-on-top, no cover in articles, Notes without filters, bundle removed, path step 2 podcast / step 3 Topmate, README owner guide, newsletter three-column front page (side · centre hero · Latest), MachineJourney replaces stacking cards.
[2026-11-29 00:57 UTC] DONE — Reading list seeded with 6 verified Anthropic engineering articles; personal-finance-mcp shown as 100+ tools everywhere on the site (project override, note wording); newsletter hero copy no longer mentions the removed question bank. Main ruleset must be enabled by the owner (repo settings not writable from here).
[2026-11-29 01:11 UTC] DONE — Newsletter path hero on phones/tablets now matches desktop: scene, explorer, glowing zig-zag trail and 3D cards in a stage frame (desktop layout unchanged); README section 3 rewritten as a step-by-step guide to adding an article with images on github.com.
[2026-11-29 02:11 UTC] DONE — SEO/AI: robots.txt welcomes search + AI crawlers; /llms.txt + /llms-full.txt generated from content; JSON-LD (Person, WebSite+SearchAction, ProfilePage, Blog, BlogPosting, ItemList); sitemap excludes redirects/search, article lastmod; robots meta; verification tokens in site.ts; scripts/check-seo.mjs gate in pnpm build; IndexNow job after deploy. Navbar shows name on all screens; Guinness tag in hero; footer redesigned (brand card + Site/Newsletter/Profile columns); cockpit readouts removed.
[2026-11-29 02:24 UTC] DONE — Performance: CSS scroll-driven reveals (no JS-gated hiding), hero quote + article head render instantly, speculation rules (prerender/prefetch on hover/tap) + Safari/Firefox fetch fallback, CSS inlined, KaTeX only for math articles, service worker (cache-first assets, network-first pages), 96/192px avatars, Three.js skipped on save-data/slow networks. Throttled phone LCP: home 2168→264 ms, about 1416→368, dashboard 1416→308, projects 1512→384; hover-then-click navigation 92–130 ms.

[2026-11-29 02:30 UTC] ACTION — Cleanup: article end-card link "Free exam prep & 1:1s" → "Book a 1:1 on Topmate" (Claude Prep was removed); homepage chapter label Departure → Launch; refreshed IntroHero comment.

[2026-11-29 02:34 UTC] PLAN — Newsletter hero: redraw PathSection scene as an anime-style sunset (golden hour in light mode, dusk in dark mode), only curved/rounded shapes (rolling hills, cel-shaded cumulus with gold rims, setting sun with lake reflection, round trees, ringed crescent moon), drop the turbulence filters, strengthen the copy scrim so headings stay readable; then run the SEO gate.
[2026-11-29 02:39 UTC] DONE — Newsletter hero redrawn as an anime sunset (curved/rounded shapes only, golden hour light / dusk dark, soft cel-shaded clouds, setting sun + lake reflection, ringed crescent moon, sparkles; turbulence filters removed; stronger desktop scrim for headline legibility). Removed the "One system, four layers." outro of MachineJourney (journey now ends on the last chamber; section shortened by 140svh). SEO gate green (20 pages); 20-page audit 0 overflow / 0 JS errors.

[2026-11-29 02:44 UTC] ISSUE — SEO: live site is crawlable (robots, sitemap, meta, JSON-LD all fine; Google already lists /contact/), but every internal link pointed at /page while GitHub Pages serves /page/ (301 hop, link ≠ canonical/sitemap URL). Site also never submitted to Search Console/Bing (owner action).
[2026-11-29 02:44 UTC] DONE — Added scripts/canonical-links.mjs (post-build: 949 internal links, JSON-LD URLs, llms files and redirect stubs → folder URLs) and a check-seo rule that fails on redirecting internal links.

[2026-11-29 02:52 UTC] DONE — Removed "How I build AI systems" from the site at the owner's request: homepage chapter, MachineJourney.astro, ExplodedStack.astro, the `approach:` data + schema, its asteroid world in the voyage scene; docs updated. Build + SEO gate green, audit clean.

[2026-11-29 03:03 UTC] DONE — Core stack redesigned as a CSS-3D machine (StackMachine.astro) on Home, About and Dashboard: each skills group is a layer box (front/top/side faces), first group on top, every skill a named module with a status LED, data buses with pulses between layers, explodes on scroll, pointer tilt on desktop; skills reordered top→base with optional `role:` field. SkillsBento removed. Checked 375/820/1440: no overflow, no JS errors; build + SEO gate green.

[2026-11-29 03:22 UTC] DONE — Imported 20 Medium articles into the newsletter (10 via the RSS feed with scripts/import-medium.mjs on playwright-core, 10 older ones via saved Firecrawl page scrapes through the same converter): original byline dates, curated tags, seoTitles for long titles, images as WebP. Comfort-food article skipped (Medium returned an error page). Added /newsletter/claude tab (Claude/Anthropic-tagged articles, CollectionPage JSON-LD, in llms.txt); /claude/* now redirects there. Newsletter home is articles-only (reading-list notes removed). Added pnpm optimize:images + 1 MB per-image guard in check:content (repo images 36 MB → 4.8 MB). Build + SEO gate green (58 pages), audit clean.
[2026-11-29 03:25 UTC] ACTION — CodeQL on PR #38 flagged import-medium.mjs (double unescaping; regex tag stripping in <pre>). Fixed: decode &amp; last; read code blocks via DOM text nodes. Re-ran a fresh import into a scratch copy: same output.

[2026-11-29 06:02 UTC] DECISION — Owner chose: skip Medium leftovers, keep generated card covers, storage A+B+C.
[2026-11-29 06:02 UTC] DONE — Formatting pass on imported articles (65 bold-line sub-headings → ### headings, no bold inside headings, LinkedIn article description rewritten) via scripts/lib/tidy-markdown.mjs, also used by the importer. Images capped at 1200 px / q78 (22 resized; newsletter images 4.2 MB). CI + deploy cache node_modules/.astro/assets. Build + SEO gate green (58 pages), audit clean.

[2026-11-29 11:57 UTC] DONE — About copy rewritten in a professional, technical register at the owner's request (tagline without "plumbing", sharper highlights, Background story); no new facts or metrics. "How I got here" heading → "Background".

[2026-11-29 12:06 UTC] DONE — Homepage credentials: Guinness World Record shown as a large featured card (certificate image + lightbox, record detail, fact chips) via new `featured`/`detail`/`facts` fields on credentials. Checked 1440/375, lightbox opens, no overflow; build + SEO gate green.

[2026-11-29 14:25 UTC] DONE — Removed the Guinness featured card description ("I was one of…") and the fact chips at the owner's request (detail/facts removed from the profile entry).

[2026-11-29 14:30 UTC] DONE — About page: featured Guinness credential card added at the top of Credentials (CredentialCards featuredOnly).

[2026-11-29 15:06 UTC] DONE — Removed the Guinness entry from About → Achievements (now the featured Credentials card); Guinness links point to /about#credentials (new anchor on the Credentials heading).

[2026-11-29 15:11 UTC] DONE — Removed the mechanical-engineering/KUKA paragraph from the About Background story at the owner's request.

[2026-11-29 16:08 UTC] DONE — Removed the MIG Welding (8-axis KUKA) certification (content/certifications/kuka-robot-welding.md) at the owner's request; the CEMS job on Experience is unchanged.

[2026-11-29 16:13 UTC] DONE — Removed both CEMS traineeships (industrial robotics, NX11/Teamcenter) from Experience at the owner's request; TCS is now the only role.

[2026-12-01 16:48 UTC] DONE — Notes: optional thumbnail (image/imageAlt) on notes; added my freeCodeCamp article "Learn the AI SDLC – The Complete Guide to Building Agent Skills" with its cover (public/images/notes, 53 KB WebP); newest note shown on the homepage as a wide card ("From my notes"); thumbnail notes render wide on the Notes tab. Fixed newsletter hero overlap at 1024–1365 px (Podcast button vs step cards). Build + SEO gate green, audit clean.
[2026-12-01 16:51 UTC] ISSUE — CI audit failed on a new critical advisory in cross-spawn 7.0.x (GHSA-ghv9-86vm-4v8m, dev-only via eslint); not caused by this PR. ACTION — pnpm override cross-spawn >=7.1.0 <8 (resolves to 7.1.2); pnpm audit --audit-level high passes.
