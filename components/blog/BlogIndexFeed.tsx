"use client";

import { useMemo, useState } from "react";
import type { NormalizedCategory, NormalizedPostSummary } from "@/lib/content";
import { getCategorySlug } from "@/lib/blog/categories";
import { BlogPagination } from "./BlogPagination";

interface BlogIndexFeedProps {
  posts: NormalizedPostSummary[];
  categories: NormalizedCategory[];
  postsPerPage?: number;
}

export function BlogIndexFeed({
  posts,
  categories,
  postsPerPage = 9,
}: BlogIndexFeedProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"latest" | "longest">("latest");

  const filteredPosts = useMemo(() => {
    const byCat =
      selectedCategory === "all"
        ? posts
        : posts.filter((p) => getCategorySlug(p.category) === selectedCategory);

    if (sortBy === "longest") {
      return [...byCat].sort((a, b) => (b.readingTime ?? 0) - (a.readingTime ?? 0));
    }
    return byCat;
  }, [posts, selectedCategory, sortBy]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[var(--blog-border)] pb-4">
        <div
          className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none"
          role="tablist"
          aria-label="Filter articles by topic"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
              selectedCategory === "all"
                ? "bg-[var(--blog-accent)] text-white shadow-2xs"
                : "border border-[var(--blog-border)] bg-[var(--blog-surface)] text-[var(--blog-text-secondary)] hover:border-[var(--blog-accent)] hover:text-[var(--blog-accent)]"
            }`}
          >
            All ({posts.length})
          </button>

          {categories.slice(0, 8).map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? "bg-[var(--blog-accent)] text-white shadow-2xs"
                    : "border border-[var(--blog-border)] bg-[var(--blog-surface)] text-[var(--blog-text-secondary)] hover:border-[var(--blog-accent)] hover:text-[var(--blog-accent)]"
                }`}
              >
                {cat.name} ({cat.count})
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
          <label
            htmlFor="blog-sort"
            className="text-xs font-medium text-[var(--blog-text-muted)]"
          >
            Sort:
          </label>
          <select
            id="blog-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "latest" | "longest")}
            className="rounded-lg border border-[var(--blog-border)] bg-[var(--blog-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--blog-text)] focus:border-[var(--blog-accent)] focus:outline-none"
          >
            <option value="latest">Newest First</option>
            <option value="longest">Most Comprehensive</option>
          </select>
        </div>
      </div>

      <BlogPagination posts={filteredPosts} postsPerPage={postsPerPage} />
    </div>
  );
}
