# sarveshtalele.org

[![Website](https://img.shields.io/website?url=https%3A%2F%2Fsarveshtalele.org&label=sarveshtalele.org&style=for-the-badge&color=6b4226)](https://sarveshtalele.org)
[![Deploy](https://img.shields.io/github/actions/workflow/status/sarveshtalele/personal-website/deploy.yml?branch=main&label=deploy&style=for-the-badge&logo=githubactions&logoColor=white)](https://github.com/sarveshtalele/personal-website/actions/workflows/deploy.yml)
[![CI](https://img.shields.io/github/actions/workflow/status/sarveshtalele/personal-website/ci.yml?label=ci&style=for-the-badge&logo=github)](https://github.com/sarveshtalele/personal-website/actions/workflows/ci.yml)
[![CodeQL](https://img.shields.io/github/actions/workflow/status/sarveshtalele/personal-website/codeql.yml?label=codeql&style=for-the-badge&logo=github)](https://github.com/sarveshtalele/personal-website/actions/workflows/codeql.yml)
[![Last commit](https://img.shields.io/github/last-commit/sarveshtalele/personal-website?style=for-the-badge&color=a67c3d)](https://github.com/sarveshtalele/personal-website/commits/main)
[![Astro](https://img.shields.io/badge/Astro-7-BC52EE?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

[![Claude Certified Architect · Professional](https://img.shields.io/badge/Claude_Certified_Architect-Professional-D97757?style=for-the-badge&logo=anthropic&logoColor=white)](https://www.credly.com/badges/a27e0744-fb64-43d7-9676-ceef2b11452a/public_url)
[![Claude Certified Architect · Foundations](https://img.shields.io/badge/Claude_Certified_Architect-Foundations-D97757?style=for-the-badge&logo=anthropic&logoColor=white)](https://www.credly.com/badges/f164b498-cc76-44ef-9962-cc79f7d61fe7/public_url)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-sarveshtalele-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/sarveshtalele)
[![arXiv](https://img.shields.io/badge/arXiv-2604.09685-B31B1B?style=for-the-badge&logo=arxiv&logoColor=white)](https://arxiv.org/abs/2604.09685)

Personal website of **Sarvesh Talele**, AI Engineer and Claude Certified Architect: portfolio, evidence-backed
dashboard, and **Sarvesh's AI Newsletter**.

**Everything on the site comes from Markdown files in [`content/`](content).** You never need to touch code. Change a
file, open a pull request, merge it, and the site updates itself about two minutes later.

---

## Contents

1. [The 30-second version](#the-30-second-version)
2. [Publish a new newsletter article](#1-publish-a-new-newsletter-article)
3. [Covers: what readers and LinkedIn see](#2-covers-what-readers-and-linkedin-see)
4. [Add an article with images (step by step)](#3-add-an-article-with-images-step-by-step)
5. [Drafts, edits and taking an article down](#4-drafts-edits-and-taking-an-article-down)
6. [Add a note to your reading list](#5-add-a-note-to-your-reading-list)
7. [Update products, podcasts and your profile](#6-update-products-podcasts-and-your-profile)
8. [Approving changes (pull requests)](#7-approving-changes-pull-requests)
9. [One-time setup: protect `main`](#8-one-time-setup-protect-main)
10. [Search engines and AI assistants](#9-search-engines-and-ai-assistants)
11. [When something goes wrong](#10-when-something-goes-wrong)
12. [Working on your computer (optional)](#11-working-on-your-computer-optional)
13. [Where everything lives](#where-everything-lives)
14. [How the site works](#how-the-site-works)

---

## The 30-second version

| I want to…           | Do this                                                                                                                            |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Publish an article   | Create `content/newsletter/<article-name>/index.md` on github.com → commit to a **new branch** → open the pull request → **Merge** |
| Add something I read | Edit `content/notes/notes.md`, add an item at the top → new branch → pull request → **Merge**                                      |
| Fix a typo           | Open the file on github.com → pencil icon → fix → new branch → pull request → **Merge**                                            |
| See what's live      | [sarveshtalele.org](https://sarveshtalele.org) (updates about 2 minutes after a merge)                                             |

**Nothing goes live until you click Merge.** That's the approval.

---

## 1. Publish a new newsletter article

Everything below works on **github.com** in your browser.

1. Open [`content/newsletter/`](content/newsletter) in the repository.
2. Click **Add file → Create new file**.
3. In the name box, type `your-article-name/index.md`. Typing the `/` creates the folder. The folder name becomes the
   web address: `sarveshtalele.org/newsletter/your-article-name`. Use lowercase words joined by dashes.
4. Paste this at the very top, then write the article underneath in normal Markdown:

   ```md
   ---
   title: 'Claude Code Hooks, Explained'
   description: 'One or two sentences. Shown on the card, in Google, and when shared on LinkedIn.'
   pubDate: 2026-12-05
   tags: [Claude, Agents]
   draft: false
   ---

   Your article starts here. Use ## for section headings; they become the article's table of contents.
   ```

5. Click **Commit changes…**, choose **"Create a new branch for this commit and start a pull request"**, and click
   **Propose changes**, then **Create pull request**.
6. Wait for the check **"Lint, type-check, validate content, build"** to turn green (about a minute).
7. Click **Merge pull request** → **Confirm merge**. The article is live about two minutes later.

### The fields at the top (frontmatter)

| Field               | Required | What it does                                                                                                            |
| ------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------- |
| `title`             | yes      | The headline (up to 140 characters). Also printed on the generated cover.                                               |
| `description`       | yes      | 1–2 sentences (up to 300). Shown on cards, in Google and in LinkedIn previews.                                          |
| `pubDate`           | yes      | `YYYY-MM-DD`. Newest articles appear first.                                                                             |
| `tags`              | no       | `[Claude, Career]`. The first tag is the topic on the cover and card; each tag gets a topic page and an archive filter. |
| `seoTitle`          | no       | Shorter title for Google results (about 60 characters).                                                                 |
| `coverTitle`        | no       | Shorter title just for the cover image, if the real one is long.                                                        |
| `cover`, `coverAlt` | no       | Your own cover image instead of the generated one (see section 2).                                                      |
| `linkedin`          | no       | Link to the LinkedIn post where you shared it. Adds a "Discuss on LinkedIn" button.                                     |
| `canonical`         | no       | If the article first appeared elsewhere (e.g. Medium).                                                                  |
| `updatedDate`       | no       | Set it when you make a real revision.                                                                                   |
| `draft`             | no       | `true` keeps it off the live site, even after merging.                                                                  |

### Already wrote it somewhere else?

Markdown or MDX from other tools usually works as-is. Rename it `index.md` (or `index.mdx`), put it in its own folder,
put its images in an `images/` folder next to it, and make sure the top has `title`, `description` and `pubDate`.
Delete a `# Title` line at the very top if there is one; the page already shows the title.

---

## 2. Covers: what readers and LinkedIn see

**You don't need to make a cover.** Every article gets one automatically in the site's deep-space style: your photo,
the article title, its first tag as the topic, and "Sarvesh's AI Newsletter".

- **Size:** 1920 × 1080, which is LinkedIn's recommended article/newsletter cover size.
- **Where:** after the article is live, download it from `https://sarveshtalele.org/covers/<article-name>.png` and
  upload the same image as the cover of your LinkedIn article or newsletter edition.
- **On the site:** it's the image on every card, and the preview when someone shares the link. The article page itself
  shows no cover, so readers go straight to the words.
- **Title too long for the cover?** Add `coverTitle: 'Shorter version'` to the frontmatter.
- **Want your own image instead?** Upload it to the article's `images/` folder, then add
  `cover: ./images/your-image.png` and `coverAlt: 'What the image shows'`. Use 1920 × 1080 (16:9) and avoid putting
  text near the edges.

---

## 3. Add an article with images (step by step)

Every article is **one folder**. The text lives in `index.md`, and its pictures live in an `images/` folder right
next to it:

```
content/newsletter/
└── claude-code-hooks-explained/        ← folder name = the web address
    ├── index.md                        ← the article (frontmatter + text)
    └── images/
        ├── hooks-flow.png              ← pictures used inside the article
        └── settings-screen.png
```

### On github.com (no install needed)

**A. Create the article and its branch**

1. Open [`content/newsletter/`](content/newsletter) → **Add file → Create new file**.
2. Type `claude-code-hooks-explained/index.md` as the name (use your own article name; lowercase words with dashes).
3. Paste the frontmatter from [section 1](#1-publish-a-new-newsletter-article) and write the article.
4. Click **Commit changes…** → choose **"Create a new branch for this commit and start a pull request"** → note the
   branch name GitHub suggests (e.g. `sarveshtalele-patch-1`) → **Propose changes**. Don't merge yet.

**B. Upload the images to the same branch**

5. At the top-left of the file list, open the **branch menu** and pick the branch from step 4.
6. Go to `content/newsletter/claude-code-hooks-explained/`.
7. Click **Add file → Upload files**.
8. On your computer, put the pictures in a folder called `images`, then drag that **whole folder** onto the upload
   page. GitHub keeps the folder, so the files land in `images/`. (If your browser won't drag folders, upload the
   pictures straight into the article folder instead and link them as `./hooks-flow.png` without `images/`.)
9. Click **Commit changes**, making sure it says **"Commit directly to the `sarveshtalele-patch-1` branch"** (your
   branch, not `main`). The images now join the same pull request.

**C. Put the images in the text**

10. Open `index.md` on the same branch → pencil icon → add each image where it belongs:

    ```md
    ![The hook runs before every tool call](./images/hooks-flow.png)

    Some text about the picture...

    ![Where to turn hooks on in settings](./images/settings-screen.png)
    ```

    The words inside `[ ]` describe the picture for screen readers and Google; write what it shows, in a few words.

11. Commit to the same branch.

**D. Approve and publish**

12. Open the pull request (the **Pull requests** tab). Under **Files changed** you'll see `index.md` and every image.
13. When the check **"Lint, type-check, validate content, build"** is green, click **Merge pull request**. The article
    and its images are live about two minutes later.

### Image tips

| Question         | Answer                                                                                                                                  |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| What formats?    | `.png`, `.jpg`, `.jpeg`, `.webp`, `.gif` (`.svg` for diagrams).                                                                         |
| How big?         | Under 1 MB each (the check goes red above that). Too big? Run `pnpm optimize:images` (WebP, 1200 px) or upload a smaller copy.          |
| File names?      | Lowercase, no spaces: `hooks-flow.png`, not `Hooks Flow (1).PNG`. The name in the text must match the file exactly, including capitals. |
| Captions?        | Put a line of text in _italics_ right under the image: `*Hooks run before and after every tool call.*`                                  |
| A cover image?   | Not needed: one is generated (section 2). For your own, add `cover: ./images/my-cover.png` and `coverAlt:` to the frontmatter.          |
| Forgot an image? | The check goes red with `image not found → ./images/name.png`. Upload it to the same branch and the check reruns.                       |

### Import your Medium articles automatically

`scripts/import-medium.mjs` turns Medium posts into newsletter articles: Markdown, images downloaded into `images/`
(as WebP, 1200 px), the original publish date, tags from the Medium topics, and a `medium:` link that adds an "Originally
published on Medium" line at the end. Run it on your computer (see section 11), check the new folders, then open a
pull request as usual:

```bash
pnpm import:medium            # your latest Medium posts (Medium's feed holds the newest 10); skips ones already here
pnpm import:medium --force    # re-import them, overwriting the folders
```

Older posts (beyond the newest 10): save the article page as HTML or Markdown and run
`pnpm import:medium --file post.html --url <medium link> --date 2025-06-01 --tags "AI, Career"`.
After importing, tidy the `tags:` so they match your topics, and add `seoTitle:` when a title is longer than about
60 characters (the build warns you). Tag an article `Claude` and it also appears on the Claude tab.

### Bringing an article from elsewhere (LinkedIn, Notion, Google Docs)

1. Export or copy it as Markdown (Notion: _Export → Markdown_; Google Docs: _File → Download → Markdown_).
2. Create the folder and `index.md` as above, paste the text under the frontmatter, and delete any `# Title` line at
   the top (the page already shows the title).
3. Download its images, upload them to `images/`, and change each image link to `./images/<file-name>`.
4. If it was first published on Medium, add `medium: https://medium.com/...` (adds an "Originally published on
   Medium" line). Your site stays the main copy for Google; add `canonical: <medium link>` only if you want Google to
   prefer the Medium version instead.

---

## 4. Drafts, edits and taking an article down

- **Not finished?** Leave the pull request open (nothing is published), or merge it with `draft: true`.
- **Fixing an article:** open its `index.md`, click the pencil icon, edit, commit to a new branch, merge the pull
  request. Add `updatedDate:` only for real revisions.
- **Taking one down:** set `draft: true` (keeps the file) or delete its folder, then merge.

---

## 5. Add a note to your reading list

Notes are links to articles, papers or talks worth reading (yours on other sites, like freeCodeCamp, or other
people's). They show on the newsletter's **Notes** tab, and the newest one also appears under "From my notes" on the
homepage.

Open [`content/notes/notes.md`](content/notes/notes.md), click the pencil icon, and add an item **at the top** of
`items:` (keep the two-space indentation):

```yaml
- title: Building effective agents
  url: https://www.anthropic.com/research/building-effective-agents
  source: Anthropic
  author: Erik Schluntz, Barry Zhang
  added: 2026-12-05
  note: The clearest explanation of when you need an agent and when a simple workflow is enough.
  topics: [Agents, Claude]
  # optional thumbnail (16:9 works best): upload it to public/images/notes/
  image: /images/notes/building-effective-agents.webp
  imageAlt: Cover of the Building effective agents article
```

A note with an `image` gets a thumbnail and is shown as a wide card at the top of the Notes tab. Keep the image
under 300 KB (WebP or JPG, about 1200 × 675).

Commit to a new branch, open the pull request, merge.

---

## 6. Update products, podcasts and your profile

| To change…                                              | Edit                                                                                                                                                                          |
| ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Topmate products (Products tab)                         | `content/products/products.md`: `title`, `type`, `price` (`Free`, `$6`, or `See price on Topmate`), `summary`, `includes`, `href`. `profile:` is also the "Get unstuck" step. |
| Podcasts and talks                                      | `content/media/appearances.md`: add the YouTube **video ID** (the part after `v=`), title, show, date, summary. The thumbnail is automatic.                                   |
| Name, headline, quote, socials, skills, About page text | `content/profile/sarvesh.md` (`about:` is the About page intro, highlights and certifications)                                                                                |
| Newsletter name, tagline, about text                    | `content/profile/sarvesh.md` → `newsletter:`                                                                                                                                  |
| Dashboard numbers                                       | `content/dashboard/metrics.md` (every number needs a `proof:` link)                                                                                                           |
| Jobs, certifications, papers                            | `content/experience/`, `content/certifications/`, `content/publications/`                                                                                                     |
| Pinned GitHub projects                                  | `content/project-settings/projects.md` → `pinned:`                                                                                                                            |

Field-by-field details: [`docs/UPDATING.md`](docs/UPDATING.md). Map of every content file:
[`content/README.md`](content/README.md).

---

## 7. Approving changes (pull requests)

Every change, whether you wrote it, an AI assistant wrote it, or a dependency update did, arrives as a **pull
request**.

1. Open the **Pull requests** tab and click the request.
2. **Files changed** shows exactly what will change. For an article, you'll see the Markdown and any images.
3. Wait for the green check **"Lint, type-check, validate content, build"**. It proves the site builds with the change.
4. Click **Merge pull request**. That's your approval; the **Actions** tab shows "Deploy to GitHub Pages", and the
   site updates about two minutes later.

Don't want it? Click **Close pull request** instead. Nothing changes.

---

## 8. One-time setup: protect `main`

This makes "nothing goes live until I merge it" a hard rule instead of a habit.

1. Repository → **Settings** → **Rules** → **Rulesets** → **New ruleset** → **New branch ruleset**.
2. **Ruleset name:** `Protect main`. **Enforcement status:** Active. Leave the bypass list empty.
3. **Target branches:** Add target → **Include default branch**.
4. Tick:
   - **Restrict deletions**
   - **Require a pull request before merging** (leave required approvals at 0; GitHub doesn't let you approve your
     own pull request, so merging is the approval)
   - **Require status checks to pass** → Add checks → `Lint, type-check, validate content, build`
   - **Block force pushes**
5. Click **Create**.

---

## 9. Search engines and AI assistants

### What happens automatically (nothing to do)

Every time you merge an article or a note, the build and deploy take care of discovery:

| Step                | What it does                                                                                                                                                                                                                                                                                                 |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Page tags**       | Every page gets a title, description, canonical link, share image (the generated 1920 × 1080 cover for articles), Open Graph and Twitter tags, and `index, follow` for robots.                                                                                                                               |
| **Structured data** | `Person` (you, linked to GitHub, LinkedIn, ORCID and Scholar), `WebSite` with site search, `ProfilePage` for About, `Blog` for the newsletter, `BlogPosting` for each article, and an `ItemList` of your reading list. This is what Google and AI answer engines use to describe you and cite your articles. |
| **Sitemap**         | `/sitemap-index.xml` lists every real page, with each article's publish or updated date. Redirects are left out.                                                                                                                                                                                             |
| **AI summaries**    | `/llms.txt` (a map of the site, your profile, every article and every note) and `/llms-full.txt` (the same plus the full text of every article), rebuilt from your Markdown on every deploy.                                                                                                                 |
| **robots.txt**      | Explicitly welcomes search engines and AI crawlers (Googlebot, Bingbot, OAI-SearchBot/GPTBot, ClaudeBot, PerplexityBot, Google-Extended, Applebot and others).                                                                                                                                               |
| **SEO check**       | The build fails if any page is missing its title, description, canonical link, share image, `<h1>` or structured data, or if an article is missing from the sitemap, `llms.txt`, `llms-full.txt` or has no cover. You'll see it on the pull request before anything goes live.                               |
| **IndexNow**        | Right after each deploy, every page is submitted to IndexNow, which Bing (behind ChatGPT search and Microsoft Copilot), Yandex, Seznam and Naver share. New articles get crawled in hours instead of weeks.                                                                                                  |

### One-time setup (10 minutes, recommended)

Google doesn't accept IndexNow, so tell it about the site once:

1. **Google Search Console:** go to [search.google.com/search-console](https://search.google.com/search-console) → **Add property** → **URL prefix** → `https://sarveshtalele.org` → choose **HTML tag** → copy only the code inside `content="…"`.
2. Paste it into `src/lib/site.ts` → `SEARCH_VERIFICATION.google`, open a pull request and merge it. Then click **Verify** in Search Console.
3. In Search Console → **Sitemaps**, submit `sitemap-index.xml`.
4. **Bing Webmaster Tools:** go to [bing.com/webmasters](https://www.bing.com/webmasters) → **Import from Google Search Console** (fastest), or add the site and paste its code into `SEARCH_VERIFICATION.bing` the same way.

After that, new articles are picked up automatically. Search Console's **URL inspection → Request indexing** speeds up an important article on Google.

---

## 10. When something goes wrong

| What you see                        | What to do                                                                                                                                                                                                           |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Red ✗ on the pull request           | Click **Details**. The message names the file and the problem, e.g. `newsletter/my-article: image not found → ./images/cover.png` or `add pubDate: to the frontmatter`. Fix it on the same branch; the check reruns. |
| Merged, but the site didn't change  | Open **Actions** → "Deploy to GitHub Pages". If it's red, click it for the error; if it's still running, wait. Then hard-refresh the page.                                                                           |
| The article isn't on the newsletter | Check `draft: false` and that `pubDate` isn't in the future-dated format by mistake (`YYYY-MM-DD`).                                                                                                                  |
| The cover has the wrong text        | The cover uses `title` (or `coverTitle`) and the first tag. Change those and merge.                                                                                                                                  |

---

## 11. Working on your computer (optional)

```bash
nvm use                     # Node 24 (minimum 22.23.4, see .nvmrc)
pnpm install
pnpm new:article "Claude Code Hooks, Explained" --tags "Claude, Agents"   # creates the folder and file (as a draft)
pnpm dev                    # preview at http://localhost:4321 (drafts are visible here)
pnpm covers                 # regenerate the covers in public/covers/
pnpm check:content          # checks images and frontmatter
pnpm check:seo              # after a build: checks titles, descriptions, sitemap, llms.txt
pnpm build                  # full production build
```

Then commit on a branch, push, and open a pull request. Don't push to `main`.

---

## Where everything lives

```
content/                     ← everything you edit (map: content/README.md)
  newsletter/<name>/index.md   one folder per article (+ images/); _template/ is a starter
  notes/notes.md               reading list
  products/products.md         Topmate products
  media/appearances.md         podcasts and talks
  profile/sarvesh.md           you: name, headline, about, skills, newsletter name
  dashboard/metrics.md         dashboard numbers (with proof links)
  project-settings/            pinned / hidden GitHub repos
  experience/ certifications/ publications/ projects/
src/                         ← the site's code (components, pages, styles)
scripts/                     ← build helpers: build-covers, fetch-github, validate-content, csp, new-article
docs/                        ← UPDATING.md (field reference), design notes and plans
HOW-TO-PUBLISH.md            ← short publishing checklist (points here)
CLAUDE.md                    ← rules for AI assistants editing this repo
progress.md                  ← timestamped log of every change
```

## How the site works

```
content/**.md(x) ─► zod schemas (src/content.config.ts) ─► src/lib/content.ts ─► pages & components
content/newsletter/* ─► scripts/build-covers.mjs ─► public/covers/<name>.png (1920×1080) + <name>-card.webp
GitHub API ─► scripts/fetch-github.mjs ─► src/data/github.json (committed fallback snapshot)
astro build ─► scripts/csp.mjs (security policy) ─► pagefind (site search) ─► scripts/check-seo.mjs ─► GitHub Pages ─► IndexNow
```

- **Pages:** `/` (a first-person space voyage with one world per section), `/dashboard`, `/projects`, `/newsletter`
  (Home · Archive · Notes · Products · About), `/newsletter/<article>`, `/about`, `/experience`, `/certifications`,
  `/publications`, `/contact`, `/search`.
- **Design:** "Deep Space": dark, indigo void, starlight text, nebula violet and gold. Newsletter readers can switch to
  light paper. All motion respects reduced-motion settings; the optional soundtrack never plays until tapped.
- **Speed:** pages show their content in about 0.3 s on a throttled phone, and links open in about 0.1 s: the next page
  is fetched (and in Chrome/Edge rendered) while you hover or start to tap, styles are built into each page, entrance
  animations never hide what's on screen, and a small offline cache (`public/sw.js`) makes repeat visits load from the
  device.
- **Deploy:** merging into `main` runs `.github/workflows/deploy.yml`; it also rebuilds daily at 03:17 UTC so GitHub
  stars and forks stay current. Pull requests run CI (content check, lint, type-check, build, dependency audit) and
  CodeQL.
- **Stack:** Astro 7, Tailwind CSS 4, MDX, Three.js (homepage scene only), sharp (covers), Pagefind, Lucide. No
  client-side frameworks, no third-party scripts, strict Content Security Policy.

## License

Content (writing, exam questions, images, photo) © Sarvesh Talele, all rights reserved. Exam questions are original
practice material, not official Anthropic exam content.
