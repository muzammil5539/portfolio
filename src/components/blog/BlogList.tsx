"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Linkedin, Search } from "lucide-react";
import { formatBlogDate } from "@/lib/utils";
import type { BlogPost } from "@/lib/mdx";

type Post = Omit<BlogPost, "content">;

interface BlogListProps {
  posts: Post[];
}

type Kind = "all" | "long" | "linkedin";
const KINDS: { id: Kind; label: string; match: (p: Post) => boolean }[] = [
  { id: "all", label: "All", match: () => true },
  { id: "long", label: "Long reads", match: (p) => !p.linkedin },
  { id: "linkedin", label: "From LinkedIn", match: (p) => Boolean(p.linkedin) },
];
const TAG_LIMIT = 10;

const chip = (active: boolean) =>
  `inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors ${
    active
      ? "border-foreground bg-foreground text-background"
      : "border-border text-text-secondary hover:border-foreground hover:text-foreground"
  }`;

function Meta({ post }: { post: Post }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-text-muted">
      <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
      <span aria-hidden="true">·</span>
      <span>{post.readTime}</span>
      {post.linkedin && (
        <span className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 text-text-secondary">
          <Linkedin className="h-3 w-3" aria-hidden="true" />
          LinkedIn
        </span>
      )}
    </div>
  );
}

export default function BlogList({ posts }: BlogListProps) {
  const [kind, setKind] = useState<Kind>("all");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [allTags, setAllTags] = useState(false);

  // Supports the WebSite SearchAction (/blog?q=term) and tag links from post pages (/blog?tag=rag).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    const tag = params.get("tag");
    if (q) setQuery(q);
    if (tag && posts.some((p) => p.tags.includes(tag))) setActiveTag(tag);
  }, [posts]);

  // Only tags shared by 2+ posts make useful filters; the rest stay searchable.
  const tags = useMemo(() => {
    const counts = new Map<string, number>();
    posts.flatMap((p) => p.tags).forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1));
    return [...counts].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([t]) => t);
  }, [posts]);
  const shownTags = allTags ? tags : tags.slice(0, TAG_LIMIT);
  // Keep a tag chosen from a link visible, even when it is outside the top tags.
  const visibleTags = activeTag && !shownTags.includes(activeTag) ? [...shownTags, activeTag] : shownTags;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const match = KINDS.find((k) => k.id === kind)!.match;
    return posts.filter(
      (p) =>
        match(p) &&
        (!activeTag || p.tags.includes(activeTag)) &&
        (!q || `${p.title} ${p.excerpt} ${p.tags.join(" ")}`.toLowerCase().includes(q)),
    );
  }, [posts, kind, activeTag, query]);

  const filtering = kind !== "all" || activeTag !== null || query.trim() !== "";
  const [featured, ...rest] = filtered;
  const showFeatured = featured && !filtering;
  const list = showFeatured ? rest : filtered;
  const reset = () => {
    setKind("all");
    setActiveTag(null);
    setQuery("");
  };

  return (
    <>
      <div className="mb-10 flex flex-col gap-4 border-y border-border py-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by kind">
            {KINDS.map((k) => (
              <button key={k.id} onClick={() => setKind(k.id)} className={chip(kind === k.id)} aria-pressed={kind === k.id}>
                {k.label}
                <span className="font-mono text-xs opacity-70">{posts.filter(k.match).length}</span>
              </button>
            ))}
          </div>
          <label className="flex min-h-11 w-full items-center gap-3 rounded-full border border-border bg-surface px-4 focus-within:border-foreground sm:w-72">
            <Search className="h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
            <span className="sr-only">Search posts</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search titles and tags"
              className="w-full min-w-0 bg-transparent text-sm text-foreground outline-none placeholder:text-text-muted"
            />
          </label>
        </div>
        {tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by tag">
            <span className="mr-1 font-mono text-xs uppercase tracking-[0.1em] text-text-muted">Topics</span>
            {visibleTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                className={chip(activeTag === tag)}
                aria-pressed={activeTag === tag}
              >
                {tag}
              </button>
            ))}
            {tags.length > TAG_LIMIT && (
              <button onClick={() => setAllTags(!allTags)} className="min-h-11 px-2 text-sm text-text-secondary underline underline-offset-4 hover:text-foreground">
                {allTags ? "Fewer topics" : `All ${tags.length} topics`}
              </button>
            )}
          </div>
        )}
      </div>

      {filtering && (
        <p className="mb-6 text-sm text-text-muted" aria-live="polite">
          {filtered.length} of {posts.length} posts.{" "}
          <button onClick={reset} className="underline underline-offset-4 hover:text-foreground">
            Clear filters
          </button>
        </p>
      )}

      {showFeatured && (
        <Link
          href={`/blog/${featured.slug}`}
          className="group mb-10 grid gap-8 rounded-3xl border border-border bg-ai-navy-light p-8 transition-colors hover:border-foreground md:grid-cols-[1.6fr_1fr] md:p-10"
        >
          <div className="flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-accent-text">Latest post</span>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl">{featured.title}</h2>
            <p className="text-lg leading-relaxed text-text-secondary">{featured.excerpt}</p>
            <Meta post={featured} />
          </div>
          <div className="flex flex-col justify-between gap-6">
            <ArrowUpRight
              className="hidden h-6 w-6 self-end text-text-muted transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1 md:block"
              aria-hidden="true"
            />
            <div className="flex flex-wrap content-end gap-2 font-mono text-xs">
              {featured.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-surface-hover px-3 py-1 text-text-secondary">{tag}</span>
              ))}
            </div>
          </div>
        </Link>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map((blog) => (
          <Link
            key={blog.slug}
            href={`/blog/${blog.slug}`}
            className="group flex flex-col gap-4 rounded-2xl border border-border bg-surface p-6 transition hover:border-foreground motion-safe:hover:-translate-y-0.5"
          >
            <Meta post={blog} />
            <h3 className="text-xl font-semibold leading-snug text-foreground transition-colors group-hover:text-accent-text">{blog.title}</h3>
            <p className="line-clamp-3 text-text-secondary">{blog.excerpt}</p>
            <span className="mt-auto pt-2 font-mono text-xs text-text-muted">{blog.tags.slice(0, 3).join(" · ")}</span>
          </Link>
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="py-12 text-center text-text-muted">
          No posts match.{" "}
          <button onClick={reset} className="underline underline-offset-4 hover:text-foreground">
            Clear filters
          </button>
        </p>
      )}
    </>
  );
}
