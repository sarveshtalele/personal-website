/**
 * Builds /llms.txt (a short map of the site for AI assistants, per llmstxt.org)
 * and /llms-full.txt (the same plus the full text of every article), straight
 * from the content collections. New articles and notes appear on the next build.
 */
import { SITE } from './site';
import { getIssues, getNotes, getProfile, getProducts, getAppearances } from './content';
import { getCollection } from 'astro:content';

const abs = (path: string) => new URL(path, SITE.url).toString();
const day = (d: Date) => d.toISOString().slice(0, 10);

export async function buildLlms(full: boolean) {
  const { data: p } = await getProfile();
  const articles = await getIssues();
  const notes = await getNotes();
  const products = await getProducts();
  const media = await getAppearances();
  const certs = await getCollection('certifications');
  const pubs = await getCollection('publications');
  const jobs = await getCollection('experience');

  const out: string[] = [];
  out.push(`# ${p.fullName}`, '', `> ${p.summary}`, '');
  out.push(
    `${p.fullName} (${p.name}): ${p.role}. Works at ${p.employer}, based in ${p.location}.`,
    ...p.about.intro,
    '',
    'Key highlights:',
    ...p.about.highlights.map((h) => `- ${h}`),
    '',
    'Certifications and recognition:',
    ...p.about.recognition.map((r) => `- ${r.text}`),
    '',
  );

  out.push('## Pages', '');
  out.push(
    `- [Home](${abs('/')}): Introduction, credentials, measured impact, how I build AI systems, projects, newsletter, podcasts, skills and experience.`,
    `- [About](${abs('/about')}): Background, key highlights, certifications, skills, education and achievements.`,
    `- [Dashboard](${abs('/dashboard')}): Evidence-backed engineering metrics; every number links to its proof.`,
    `- [Projects](${abs('/projects')}): Public GitHub repositories (agentic AI, MCP servers, RAG, Claude Code skills).`,
    `- [Experience](${abs('/experience')}): Work history.`,
    `- [Certifications](${abs('/certifications')}): Verifiable credentials with links to the issuers.`,
    `- [Publications](${abs('/publications')}): Research papers.`,
    `- [Contact](${abs('/contact')}): Topmate and LinkedIn.`,
    '',
  );

  out.push(`## ${p.newsletter.name}`, '', p.newsletter.about, '');
  out.push(
    `- [Newsletter home](${abs('/newsletter')})`,
    `- [Archive](${abs('/newsletter/archive')})`,
    `- [Claude articles](${abs('/newsletter/claude')})`,
    '',
  );
  for (const a of articles) {
    out.push(`- [${a.data.title}](${abs(`/newsletter/${a.id}`)}) (${day(a.data.pubDate)}): ${a.data.description}`);
  }
  out.push('');

  if (notes.items.length) {
    out.push(`## Reading list (${abs('/newsletter/notes')})`, '', notes.intro, '');
    for (const n of notes.items) {
      out.push(`- [${n.title}](${n.url}), ${n.source}${n.author ? `, ${n.author}` : ''}: ${n.note}`);
    }
    out.push('');
  }

  if (media.length) {
    out.push('## Podcasts and talks', '');
    for (const m of media) out.push(`- [${m.title}](${m.url}), ${m.show} (${day(m.date)}): ${m.summary}`);
    out.push('');
  }

  out.push('## Credentials', '');
  for (const c of certs)
    out.push(`- ${c.data.title}, ${c.data.issuer}${c.data.credentialUrl ? ` (verify: ${c.data.credentialUrl})` : ''}`);
  for (const pub of pubs)
    out.push(`- Paper: ${pub.data.title}, ${pub.data.venue}${pub.data.url ? ` (${pub.data.url})` : ''}`);
  out.push('');

  out.push('## Experience', '');
  for (const j of jobs) out.push(`- ${j.data.role}, ${j.data.company}${j.data.current ? ' (current)' : ''}`);
  out.push('');

  out.push('## Work with me', '');
  for (const pr of products.items) out.push(`- [${pr.title}](${pr.href}): ${pr.summary}`);
  out.push('');

  out.push('## Profiles', '');
  for (const [k, v] of Object.entries(p.socials)) if (v) out.push(`- ${k}: ${v}`);
  out.push('');

  if (full) {
    out.push('---', '', '# Full text of every article', '');
    for (const a of articles) {
      out.push(
        `## ${a.data.title}`,
        '',
        `URL: ${abs(`/newsletter/${a.id}`)}`,
        `Published: ${day(a.data.pubDate)} · Author: ${p.fullName} · Topics: ${a.data.tags.join(', ')}`,
        '',
        a.data.description,
        '',
        (a.body ?? '').trim(),
        '',
        '---',
        '',
      );
    }
  } else {
    out.push(`The full text of every article is at ${abs('/llms-full.txt')}.`, '');
  }
  return out.join('\n');
}
