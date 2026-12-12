import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const contentDirectory = path.join(process.cwd(), 'content/blog');

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  /** Optional cover image path (e.g. /blog/covers/foo.png). */
  cover?: string;
  /** URL of the LinkedIn post this blog was first published as. */
  linkedin?: string;
  /** URL and title of the article the post discusses. */
  source?: string;
  sourceTitle?: string;
  /** Drafts are hidden from the index, feed, sitemap and static routes in production builds. */
  draft: boolean;
  content: string;
}

const WORDS_PER_MINUTE = 200;

export interface Heading {
  id: string;
  text: string;
  level: 2 | 3;
}

export function estimateReadTime(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / WORDS_PER_MINUTE));
  return `${minutes} min read`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

/** h2/h3 headings of an MDX body, skipping fenced code blocks. */
export function extractHeadings(content: string): Heading[] {
  const headings: Heading[] = [];
  let inFence = false;
  for (const line of content.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    if (inFence) continue;
    const m = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (m) {
      const text = m[2]!.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[`*_]/g, '');
      headings.push({ id: slugify(text), text, level: m[1]!.length as 2 | 3 });
    }
  }
  return headings;
}

/** Normalises mixed frontmatter (excerpt/description, free-form dates) into one schema. */
export function normalizeFrontmatter(
  data: Record<string, unknown>,
  content: string,
): Omit<BlogPost, 'slug' | 'content'> {
  const parsed = new Date(String(data.date ?? ''));
  const date = Number.isNaN(parsed.getTime()) ? '' : parsed.toISOString().slice(0, 10);
  const tags = Array.isArray(data.tags) ? data.tags.map((t) => String(t).toLowerCase()) : [];
  return {
    title: String(data.title ?? ''),
    // `excerpt` is the canonical key; `description` is accepted for older posts.
    excerpt: String(data.excerpt ?? data.description ?? ''),
    date,
    readTime: estimateReadTime(content), // always derived: a hand-written readTime drifts
    tags,
    cover: typeof data.cover === 'string' && data.cover ? data.cover : undefined,
    draft: data.draft === true,
    linkedin: httpsUrl(data.linkedin),
    source: httpsUrl(data.source),
    sourceTitle: typeof data.sourceTitle === 'string' && data.sourceTitle ? data.sourceTitle : undefined,
  };
}

/** Keeps only absolute https URLs, so a typo can't render a relative or javascript: link. */
function httpsUrl(value: unknown): string | undefined {
  return typeof value === 'string' && /^https:\/\/[^\s]+$/.test(value) ? value : undefined;
}

/** Up to `limit` other posts, ranked by shared tags, then by date (posts arrive newest first). */
export function relatedPosts<T extends { slug: string; tags: string[] }>(posts: T[], current: T, limit = 3): T[] {
  return posts
    .filter((p) => p.slug !== current.slug)
    .map((p, i) => ({ p, i, score: p.tags.filter((t) => current.tags.includes(t)).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, limit)
    .map((x) => x.p);
}

/** Drops a leading `# Title` line: the post page renders the frontmatter title itself. */
export function stripLeadingTitle(content: string): string {
  return content.replace(/^\s*#\s+.+\n/, '');
}

function readPost(slug: string): BlogPost | null {
  try {
    let fullPath = path.join(contentDirectory, `${slug}.mdx`);
    if (!fs.existsSync(fullPath)) fullPath = path.join(contentDirectory, `${slug}.md`);
    const parsed = matter(fs.readFileSync(fullPath, 'utf8'));
    const { data } = parsed;
    const content = stripLeadingTitle(parsed.content); // the page header already renders the title
    return { slug, ...normalizeFrontmatter(data, content), content };
  } catch {
    return null;
  }
}

export function getBlogPosts(): Omit<BlogPost, 'content'>[] {
  if (!fs.existsSync(contentDirectory)) return [];

  return fs
    .readdirSync(contentDirectory)
    .filter((f) => f.endsWith('.md') || f.endsWith('.mdx'))
    .map((f) => readPost(f.replace(/\.mdx?$/, '')))
    .filter((p): p is BlogPost => p !== null && isPublished(p))
    .map(({ content: _content, ...meta }) => meta) // eslint-disable-line @typescript-eslint/no-unused-vars
    .sort((a, b) => b.date.localeCompare(a.date));
}

const isPublished = (post: Pick<BlogPost, 'draft'>) => !post.draft || process.env.NODE_ENV !== 'production';

export function getBlogPost(slug: string): BlogPost | null {
  const post = readPost(slug);
  return post && isPublished(post) ? post : null;
}
