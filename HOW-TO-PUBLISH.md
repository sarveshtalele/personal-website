# How to publish a newsletter article

The full, step-by-step guide is in the [README](README.md#1-publish-a-new-newsletter-article). The short version:

1. On github.com, open `content/newsletter/` → **Add file → Create new file** → name it `your-article-name/index.md`.
2. Paste the frontmatter (`title`, `description`, `pubDate`, `tags`, `draft: false`) and write the article below it.
3. **Commit changes… → Create a new branch and start a pull request.**
4. When the check is green, click **Merge pull request**. It's live about two minutes later.

A 1920 × 1080 cover is generated for you (download it from `sarveshtalele.org/covers/<article-name>.png` for
LinkedIn). Images go in the article's `images/` folder. Reading-list notes go in `content/notes/notes.md`.
Already on Medium? `pnpm import:medium` brings your latest Medium posts in
([README](README.md#import-your-medium-articles-automatically)).

Nothing goes live until you merge. To make that a hard rule, follow
[One-time setup: protect `main`](README.md#8-one-time-setup-protect-main).
