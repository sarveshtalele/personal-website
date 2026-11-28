# How to publish a newsletter article

You don't need to install anything. Everything below works on **github.com** in your browser.

**Nothing goes live until you approve it.** `main` is protected: every new article (and every other change) arrives
as a **pull request**, an automatic check validates it, and it only goes live when you click **Merge**. About two
minutes later it's at `sarveshtalele.org/newsletter/<folder-name>`.

---

## Publishing an article (6 steps)

1. **Open** [`content/newsletter/`](content/newsletter) on GitHub.
2. **Create the article file.** Click **Add file → Create new file** and type the name as
   `my-article-name/index.md`. Typing the `/` creates the folder. The folder name becomes the URL, so use lowercase
   words and dashes, e.g. `claude-code-hooks-explained/index.md`.
3. **Paste this at the top**, then write your article below it in normal Markdown:

   ```md
   ---
   title: 'Claude Code Hooks, Explained'
   description: 'One or two sentences. Shown on the card, in Google, and when shared on LinkedIn.'
   pubDate: 2026-12-05
   tags: [Claude, Agents]
   cover: ./images/cover.png
   coverAlt: 'What the cover image shows'
   draft: false
   ---

   Your article starts here...
   ```

4. **Commit to a new branch.** Click **Commit changes…**, choose **"Create a new branch for this commit and start a
   pull request"**, and confirm. (Committing straight to `main` is blocked, so this is the only option.)
5. **Add images** (skip if you have none): switch to your new branch, open the article's folder, click **Add file →
   Upload files**, and drag your images in, committing to the same branch. In the text, add an image like this:
   `![What the image shows](./images/screenshot-1.png)`. Images live in an `images/` folder inside the article's
   folder.
6. **Approve it.** Open the pull request. When the check **"Lint, type-check, validate content, build"** is green,
   read the changes under **Files changed**, then click **Merge pull request**. That's your approval: the site
   rebuilds and the article is live in about two minutes. If the check is red, click **Details** to see what to fix.

Not ready yet? Leave the pull request open, or set `draft: true`. Nothing is published until you merge.

## Adding a note to your reading list

Open [`content/notes/notes.md`](content/notes/notes.md), click the pencil icon, and add an item at the top of
`items:`:

```yaml
- title: The article's title
  url: https://example.com/the-article
  source: Anthropic
  author: Who wrote it
  added: 2026-12-05
  note: One line on why it's worth reading.
  topics: [Claude, Agents]
```

Commit to a new branch and start a pull request, then merge it, the same way as above. It appears on the
newsletter's **Notes** tab and in "From my reading list" on the newsletter home.

## One-time setup: protect `main` (2 minutes)

This is what makes "nothing goes live until I approve it" true. Do it once:

1. On GitHub, open the repository → **Settings** → **Rules** → **Rulesets** → **New ruleset** → **New branch
   ruleset**.
2. **Ruleset name:** `Protect main`. **Enforcement status:** Active. Leave the bypass list empty.
3. **Target branches:** Add target → **Include default branch**.
4. Tick these rules:
   - **Restrict deletions**
   - **Require a pull request before merging** (leave required approvals at 0; GitHub doesn't let you approve your
     own pull request, so merging is the approval)
   - **Require status checks to pass** → Add checks → `Lint, type-check, validate content, build`
   - **Block force pushes**
5. Click **Create**.

From then on, every change, including the ones I make, comes to you as a pull request to review and merge.

---

## What happens automatically

| You do                                               | The site does                                                                                             |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Merge a PR with `content/newsletter/<name>/index.md` | Adds the article to `/newsletter` (newest first), the archive, the homepage, the sitemap, and site search |
| Add `tags:`                                          | Creates a topic page for each tag and adds it to the archive filters and topic shelves                    |
| Add `cover:`                                         | Uses it on the card, at the top of the article, and as the LinkedIn/Twitter preview image                 |
| Add `seoTitle:`                                      | Uses it as the Google title (keep it under ~60 characters); `title` stays on the page                     |
| Add `linkedin:`                                      | Shows "Join the discussion on LinkedIn" at the end of the article                                         |
| Upload images                                        | Resizes and compresses them for fast loading                                                              |

## Every field

| Field                 | Required | Notes                                                            |
| --------------------- | -------- | ---------------------------------------------------------------- |
| `title`               | yes      | The headline, up to 140 characters                               |
| `description`         | yes      | 1–2 sentences, up to 300 characters                              |
| `pubDate` (or `date`) | yes      | `YYYY-MM-DD`                                                     |
| `tags`                | no       | `[Claude, Career]`; each becomes a topic filter                  |
| `seoTitle`            | no       | Shorter title for search results                                 |
| `cover`, `coverAlt`   | no       | `./images/cover.png` plus a short description for screen readers |
| `linkedin`            | no       | Link to the LinkedIn post where you shared the article           |
| `canonical`           | no       | If it first appeared elsewhere (e.g. Medium)                     |
| `updatedDate`         | no       | Set when you make a real revision                                |
| `draft`               | no       | `true` hides it from the live site                               |

## Already have a Markdown or MDX file?

Files from other tools usually work as they are. Rename the file to `index.md` (or `index.mdx`), put it in its own
folder with its images in `images/`, and check the frontmatter has `title`, `description`, and `pubDate` or `date`.
If the file starts with a `# Title` line, delete it, because the page already shows the title.

## If the build fails

Open **Actions → the red run → build**. The error names the file and the problem, e.g.
`newsletter/my-article: image not found → ./images/cover.png` or `add pubDate: to the frontmatter`. Fix it on GitHub
and commit again.

## From your computer (optional)

```bash
pnpm new:article "Claude Code Hooks, Explained" --tags "Claude, Agents"   # creates the folder and file
pnpm dev                                                                  # preview at http://localhost:4321
pnpm check:content                                                        # checks images and frontmatter
```

---

Other things you can update the same way: products on the newsletter's Products tab (`content/products/products.md`),
references (`content/references/links.md`), podcasts (`content/media/appearances.md`), your profile, projects, and the
Claude question bank. See
[`content/README.md`](content/README.md) for the map and [`docs/UPDATING.md`](docs/UPDATING.md) for details.
