/**
 * Newsletter formatting for imported articles (shared by import-medium.mjs and
 * optimize-images.mjs callers). Medium writers often use a bold line as a
 * sub-heading; here those become real `###` headings so they read like the rest
 * of the newsletter and show up in the table of contents. Code blocks are left
 * untouched.
 */
export function tidyMarkdown(md) {
  const parts = md.split(/(^```[\s\S]*?^```)/m);
  return parts
    .map((part, i) => {
      if (i % 2 === 1) return part; // inside a code fence
      return (
        part
          // A paragraph that is only bold text (≤ 90 chars) → sub-heading. Trailing colon dropped.
          .replace(/(^|\n\n)\*\*([^*\n]{2,90}?)\*\*[ \t]*(?=\n\n|\n?$)/g, (_m, lead, text) => {
            const t = text.trim().replace(/[:：]\s*$/, '');
            return `${lead}### ${t}`;
          })
          // Headings never need bold inside them.
          .replace(/^(#{2,4} )\*\*(.+?)\*\*[ \t]*$/gm, '$1$2')
          .replace(/\n{3,}/g, '\n\n')
      );
    })
    .join('');
}

/** Image settings for every newsletter image kept in the repository. */
export const IMAGE = { width: 1200, quality: 78 };
