import Link from "next/link";
import type { NormalizedPostSummary } from "@/lib/content";
import { formatDate } from "@/lib/blog/utils";
import { getCategorySlug, getCategoryLabel, getCategoryAccent } from "@/lib/blog/categories";
import { PostCoverImage } from "./PostCoverImage";
import { ArrowRight, Clock } from "lucide-react";

interface BlogCardProps {
  post: NormalizedPostSummary;
  /** Set true for the first/above-the-fold card to prioritize LCP. */
  priority?: boolean;
}

export function BlogCard({ post, priority = false }: BlogCardProps) {
  const categorySlug = getCategorySlug(post.category);
  const categoryLabel = getCategoryLabel(categorySlug);
  const categoryAccent = getCategoryAccent(categorySlug);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--blog-border)] bg-[var(--blog-surface)] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--blog-accent)]/45 hover:shadow-md">
      <Link
        href={`/blog/${post.slug}`}
        className="relative block aspect-[16/9] w-full shrink-0 overflow-hidden border-b border-[var(--blog-border)]/70 bg-[var(--blog-surface2)]"
        aria-label={post.title}
      >
        <PostCoverImage
          src={post.image}
          alt={post.title}
          categorySlug={categorySlug}
          categoryLabel={categoryLabel}
          categoryAccent={categoryAccent}
          examType={post.examType}
          readingTime={post.readingTime}
          priority={priority}
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Link
              href={`/blog/category/${categorySlug}`}
              className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide transition-opacity hover:opacity-80"
              style={{
                backgroundColor: `color-mix(in srgb, ${categoryAccent} 14%, transparent)`,
                color: categoryAccent,
              }}
            >
              {categoryLabel}
            </Link>
            {post.examType && (
              <span className="rounded-md border border-[var(--blog-border)] bg-[var(--blog-bg)] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[var(--blog-text-muted)]">
                {post.examType}
              </span>
            )}
          </div>
          {post.readingTime > 0 && (
            <div className="flex items-center gap-1 text-[11px] font-medium text-[var(--blog-text-muted)]">
              <Clock className="h-3 w-3" />
              <span>{post.readingTime} min</span>
            </div>
          )}
        </div>

        <h3 className="mt-3 text-base sm:text-[1.0625rem] font-bold leading-snug text-[var(--blog-text)] transition-colors group-hover:text-[var(--blog-accent)] line-clamp-2">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>

        <p className="mt-2 flex-1 text-xs sm:text-sm leading-relaxed text-[var(--blog-text-secondary)] line-clamp-3">
          {post.description}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-[var(--blog-border)] pt-3.5 text-xs text-[var(--blog-text-muted)]">
          <time dateTime={post.published}>{formatDate(post.published)}</time>
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1 font-semibold text-[var(--blog-accent)] transition-colors hover:opacity-85"
          >
            Read guide
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
