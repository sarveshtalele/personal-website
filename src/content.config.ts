/**
 * Content collections — every editable piece of the site lives in Markdown/MDX
 * under content/. Each schema below validates its files at build time, so a
 * typo in frontmatter fails the build with a clear message instead of shipping
 * a broken page. See CLAUDE.md → "Editing content" for the field reference.
 */
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

/** Only allow absolute https URLs or site-relative paths in rendered links. */
const link = z.string().refine((v) => v.startsWith('/') || /^https:\/\//.test(v) || v.startsWith('mailto:'), {
  message: 'must be an https:// URL, a mailto: link, or a site path starting with /',
});

/* -------------------------------------------------------------------------- */
/* Profile — the single source of truth for who you are                       */
/* -------------------------------------------------------------------------- */
const profile = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/profile' }),
  schema: z.object({
    name: z.string(),
    fullName: z.string(),
    role: z.string(),
    headline: z.string(),
    tagline: z.string(),
    summary: z.string(),
    location: z.string(),
    employer: z.string(),
    photo: z.string(),
    heroLabel: z.string().default('AI Engineer'),
    heroChips: z.array(z.string()).max(3).default([]),
    newsletter: z
      .object({ name: z.string(), tagline: z.string(), about: z.string() })
      .default({ name: 'Newsletter', tagline: '', about: '' }),
    quotes: z.array(z.object({ text: z.string(), author: z.string(), source: z.string().optional() })).min(1),
    socials: z.object({
      github: link,
      linkedin: link,
      medium: link.optional(),
      scholar: link.optional(),
      orcid: link.optional(),
      topmate: link.optional(),
      credly: link.optional(),
    }),
    credentials: z.array(
      z.object({
        label: z.string(),
        href: link,
        /** Optional badge image in public/ (e.g. /images/badges/x.png); otherwise an icon is chosen. */
        badge: z.string().optional(),
        /** Short line under the title, e.g. issuer or year. */
        note: z.string().optional(),
        /** Optional full image (e.g. a certificate photo) shown in a lightbox. */
        image: z.string().optional(),
        imageAlt: z.string().optional(),
        /** Show as a large, full-width card at the top of the homepage credentials (shows `image`). */
        featured: z.boolean().default(false),
        /** One or two sentences shown on a featured card. */
        detail: z.string().optional(),
        /** Short facts shown as chips on a featured card, e.g. "112,314 participants". */
        facts: z.array(z.string()).default([]),
      }),
    ),
    about: z
      .object({
        intro: z.array(z.string()).default([]),
        highlights: z.array(z.string()).default([]),
        recognition: z.array(z.object({ text: z.string(), href: link.optional() })).default([]),
      })
      .default({ intro: [], highlights: [], recognition: [] }),
    achievements: z.array(z.object({ text: z.string(), href: link.optional() })),
    education: z.array(z.object({ degree: z.string(), institution: z.string(), year: z.string(), detail: z.string() })),
    skills: z.array(z.object({ group: z.string(), role: z.string().optional(), items: z.array(z.string()) })),
  }),
});

/* -------------------------------------------------------------------------- */
/* Dashboard — evidence-backed metrics. Every number must cite proof.          */
/* -------------------------------------------------------------------------- */
const dashboard = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/dashboard' }),
  schema: z.object({
    title: z.string(),
    intro: z.string(),
    impact: z.array(
      z.object({
        value: z.string(),
        label: z.string(),
        context: z.string(),
        proof: link,
        proofLabel: z.string(),
      }),
    ),
    highlights: z.array(
      z.object({ title: z.string(), description: z.string(), href: link, linkLabel: z.string(), icon: z.string() }),
    ),
  }),
});

/* -------------------------------------------------------------------------- */
/* Projects — settings for the GitHub-powered projects page                   */
/* -------------------------------------------------------------------------- */
const projectSettings = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/project-settings' }),
  schema: z.object({
    /** Repo names (exact, case-sensitive) shown first, in this order. */
    pinned: z.array(z.string()).default([]),
    /** Repo names never shown on the site. */
    hidden: z.array(z.string()).default([]),
    /** GitHub topic → filter label. Only these topics become category filters. */
    categories: z.record(z.string(), z.string()).default({}),
    /** Optional per-repo overrides (nicer description, demo link, category). */
    overrides: z
      .record(
        z.string(),
        z.object({
          description: z.string().optional(),
          demo: link.optional(),
          categories: z.array(z.string()).optional(),
        }),
      )
      .default({}),
  }),
});

/** Optional long-form case studies for individual projects (/projects/<id>). */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      repo: z.string().optional(),
      tags: z.array(z.string()).default([]),
      techStack: z.array(z.string()).default([]),
      github: link.optional(),
      demo: link.optional(),
      docs: link.optional(),
      image: image().optional(),
      draft: z.boolean().default(false),
    }),
});

/* -------------------------------------------------------------------------- */
/* Newsletter: one issue per folder (content/newsletter/<slug>/index.md +      */
/* images/) or a single file (content/newsletter/<slug>.md).                    */
/* -------------------------------------------------------------------------- */
const newsletter = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './content/newsletter',
    // "my-issue/index.md" and "my-issue.md" both become the URL /newsletter/my-issue
    generateId: ({ entry }) => entry.replace(/\/index\.mdx?$/, '').replace(/\.mdx?$/, ''),
  }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string().max(140),
        /** Shorter title for Google results (optional, ~60 characters). */
        seoTitle: z.string().max(70).optional(),
        description: z.string().max(300),
        /** Either `pubDate` or `date` works. */
        pubDate: z.coerce.date().optional(),
        date: z.coerce.date().optional(),
        updatedDate: z.coerce.date().optional(),
        /** Issue number. Leave it out and issues are numbered by date automatically. */
        issue: z.number().int().positive().optional(),
        tags: z.array(z.string()).default([]),
        /** Shorter title for the generated cover image (optional). */
        coverTitle: z.string().max(90).optional(),
        cover: image().optional(),
        coverAlt: z.string().default(''),
        /** Where this was also posted, e.g. the LinkedIn post or Medium article. */
        linkedin: link.optional(),
        canonical: link.optional(),
        /** The original Medium article, when the post was imported from Medium. */
        medium: link.optional(),
        draft: z.boolean().default(false),
      })
      .refine((d) => d.pubDate || d.date, { message: 'add `pubDate:` (or `date:`) to the frontmatter' })
      .transform((d) => ({ ...d, pubDate: (d.pubDate ?? d.date)! })),
});

/* -------------------------------------------------------------------------- */
/* Products: Topmate offerings shown in the newsletter                         */
/* -------------------------------------------------------------------------- */
const products = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/products' }),
  schema: z.object({
    title: z.string(),
    intro: z.string(),
    profile: link,
    rating: z.number().min(0).max(5).optional(),
    ratings: z.number().int().nonnegative().optional(),
    items: z.array(
      z.object({
        title: z.string(),
        type: z.string(),
        price: z.string(),
        badge: z.string().optional(),
        icon: z.enum(['bundle', 'call', 'heart', 'book']).default('book'),
        summary: z.string(),
        includes: z.array(z.string()).default([]),
        href: link,
      }),
    ),
    testimonials: z.array(z.object({ text: z.string(), author: z.string() })).default([]),
  }),
});

/* -------------------------------------------------------------------------- */
/* Media: podcasts and talks I've appeared on                                 */
/* -------------------------------------------------------------------------- */
const media = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/media' }),
  schema: z.object({
    items: z
      .array(
        z.object({
          title: z.string(),
          show: z.string(),
          host: z.string().optional(),
          date: z.coerce.date(),
          /** YouTube video ID; the link and thumbnail are built from it. */
          youtube: z.string().regex(/^[\w-]{6,20}$/, 'use just the video ID, e.g. ke1gVk8Ksno'),
          summary: z.string().default(''),
          topics: z.array(z.string()).default([]),
        }),
      )
      .default([]),
  }),
});

/* -------------------------------------------------------------------------- */
/* Notes: my reading list of useful articles by others (newsletter tab)       */
/* -------------------------------------------------------------------------- */
const notes = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/notes' }),
  schema: z.object({
    title: z.string(),
    intro: z.string(),
    items: z
      .array(
        z.object({
          title: z.string(),
          url: link,
          source: z.string(),
          author: z.string().optional(),
          added: z.coerce.date(),
          note: z.string().default(''),
          topics: z.array(z.string()).default([]),
          /** Optional thumbnail in public/, e.g. /images/notes/my-article.webp (16:9 works best). */
          image: z
            .string()
            .regex(/^\/[^\s]+$/, 'image must be a path in public/, starting with /')
            .optional(),
          imageAlt: z.string().optional(),
        }),
      )
      .default([]),
  }),
});

const publications = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './content/publications' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    venue: z.string(),
    pubDate: z.coerce.date(),
    authors: z.array(z.string()).default([]),
    url: link.optional(),
    pdf: link.optional(),
    badges: z.array(z.object({ label: z.string(), href: link })).default([]),
  }),
});

const certifications = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './content/certifications' }),
  schema: z.object({
    title: z.string(),
    issuer: z.string(),
    date: z.coerce.date(),
    credentialUrl: link.optional(),
    badge: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './content/experience' }),
  schema: z.object({
    company: z.string(),
    role: z.string(),
    title: z.string(),
    location: z.string().optional(),
    startDate: z.coerce.date(),
    endDate: z.coerce.date().optional(),
    current: z.boolean().default(false),
    companyUrl: link.optional(),
    highlights: z.array(z.string()).default([]),
  }),
});

export const collections = {
  profile,
  dashboard,
  projectSettings,
  projects,
  newsletter,
  notes,
  media,
  products,
  publications,
  certifications,
  experience,
};
