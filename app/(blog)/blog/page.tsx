import Link from "next/link";
import {
  getAllPosts,
  getFeaturedPost,
  getCategories,
} from "@/lib/blog/posts";
import { generateBlogMetadata } from "@/lib/blog/seo";
import {
  generateWebSiteSchema,
  generateOrganizationSchema,
} from "@/lib/blog/schema";
import { formatDate } from "@/lib/blog/utils";
import {
  getCategorySlug,
  getCategoryLabel,
  getCategoryAccent,
} from "@/lib/blog/categories";
import { SearchBox } from "@/components/blog/SearchBox";
import { BlogIndexFeed } from "@/components/blog/BlogIndexFeed";
import { PostCoverImage } from "@/components/blog/PostCoverImage";
import { Suspense } from "react";
import {
  ArrowRight,
  Clock,
  GraduationCap,
  Sparkles,
} from "lucide-react";

export const metadata = generateBlogMetadata();
export const revalidate = 86400; // 24 hours

const POSTS_PER_PAGE = 9;

export default async function BlogHomePage() {
  const [rawPosts, rawFeatured, rawCategories] = await Promise.all([
    getAllPosts(),
    getFeaturedPost(),
    getCategories(),
  ]);

  const indexablePosts = rawPosts.filter((p) => !p.noindex);
  const posts = indexablePosts.length > 0 ? indexablePosts : rawPosts;
  const featured =
    rawFeatured && !rawFeatured.noindex ? rawFeatured : (posts[0] ?? null);
  const categories = rawCategories.filter((c) => c.count > 0);

  // Pick 3 recent highlights excluding the featured article
  const editorPicks = posts
    .filter((p) => p.slug !== featured?.slug)
    .slice(0, 3);

  const webSiteSchema = generateWebSiteSchema();
  const organizationSchema = generateOrganizationSchema();

  return (
    <div className="space-y-12 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      {/* ── Compact Editorial Masthead ── */}
      <section className="border-b border-[var(--blog-border)] bg-gradient-to-b from-[var(--blog-surface)] to-[var(--blog-bg)]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--blog-accent)]/25 bg-[var(--blog-accent-tint)] px-3 py-1 text-xs font-semibold text-[var(--blog-accent)] mb-4">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Neb Master Editorial · Notes, Essays &amp; Exam Guides</span>
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-[var(--blog-text)] sm:text-4xl lg:text-5xl lg:leading-[1.12]">
                Clear Study Notes, Essays &amp; Board Exam Prep
              </h1>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--blog-text-secondary)]">
                Curriculum-aligned BLE, SEE, and NEB study guides alongside thoughtful English essays and stories—written for clarity, fast revision, and exam readiness.
              </p>
            </div>

            <div className="w-full lg:w-[400px] shrink-0">
              <SearchBox />
            </div>
          </div>
        </div>
      </section>

      {/* ── Lead Magazine Grid: 1 Featured Story + 3 Quick Picks ── */}
      {featured && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 items-stretch">
            {/* Left Lead Story */}
            <Link
              href={`/blog/${featured.slug}`}
              className="group lg:col-span-7 flex flex-col overflow-hidden rounded-2xl border border-[var(--blog-border)] bg-[var(--blog-surface)] shadow-xs transition-all duration-300 hover:border-[var(--blog-accent)]/45 hover:shadow-lg"
            >
              <div className="relative aspect-[16/9] overflow-hidden border-b border-[var(--blog-border)]/70 bg-[var(--blog-surface2)]">
                <PostCoverImage
                  src={featured.image}
                  alt={featured.title}
                  categorySlug={getCategorySlug(featured.category)}
                  categoryLabel={getCategoryLabel(getCategorySlug(featured.category))}
                  categoryAccent={getCategoryAccent(getCategorySlug(featured.category))}
                  examType={featured.examType}
                  readingTime={featured.readingTime}
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  variant="hero"
                />
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <div className="flex items-center gap-2">
                  <span
                    className="inline-flex items-center rounded-full px-3 py-0.5 text-xs font-semibold"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${getCategoryAccent(getCategorySlug(featured.category))} 15%, transparent)`,
                      color: getCategoryAccent(getCategorySlug(featured.category)),
                    }}
                  >
                    {getCategoryLabel(getCategorySlug(featured.category))}
                  </span>
                  <span className="text-xs font-medium text-[var(--blog-text-muted)]">
                    Featured Guide
                  </span>
                </div>

                <h2 className="mt-3 text-xl sm:text-2xl lg:text-[1.7rem] font-bold tracking-tight text-[var(--blog-text)] group-hover:text-[var(--blog-accent)] transition-colors leading-snug">
                  {featured.title}
                </h2>

                <p className="mt-2.5 flex-1 text-sm sm:text-base leading-relaxed text-[var(--blog-text-secondary)] line-clamp-3">
                  {featured.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--blog-border)] pt-4 text-xs text-[var(--blog-text-muted)]">
                  <div className="flex items-center gap-2.5">
                    <span className="font-semibold text-[var(--blog-text)]">
                      {featured.author}
                    </span>
                    <span>·</span>
                    <time dateTime={featured.published}>
                      {formatDate(featured.published)}
                    </time>
                    <span>·</span>
                    <span>{featured.readingTime} min read</span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-semibold text-[var(--blog-accent)]">
                    Read article <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>

            {/* Right Column: Latest Editor Picks */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between px-1">
                <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--blog-text-muted)]">
                  Latest Published Guides
                </h2>
                <Link
                  href="#all-articles"
                  className="text-xs font-semibold text-[var(--blog-accent)] hover:underline"
                >
                  Browse all ({posts.length}) →
                </Link>
              </div>

              <div className="flex-1 flex flex-col gap-3.5">
                {editorPicks.map((item) => {
                  const catSlug = getCategorySlug(item.category);
                  const catAccent = getCategoryAccent(catSlug);
                  return (
                    <Link
                      key={item.slug}
                      href={`/blog/${item.slug}`}
                      className="group flex flex-1 flex-col justify-between rounded-2xl border border-[var(--blog-border)] bg-[var(--blog-surface)] p-5 transition-all hover:border-[var(--blog-accent)]/45 hover:shadow-sm"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="text-[11px] font-semibold uppercase tracking-wider"
                            style={{ color: catAccent }}
                          >
                            {getCategoryLabel(catSlug)}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] text-[var(--blog-text-muted)]">
                            <Clock className="h-3 w-3" />
                            {item.readingTime} min
                          </span>
                        </div>
                        <h3 className="mt-1.5 text-base font-bold leading-snug text-[var(--blog-text)] group-hover:text-[var(--blog-accent)] transition-colors line-clamp-2">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--blog-text-secondary)] line-clamp-2">
                          {item.description}
                        </p>
                      </div>
                      <div className="mt-3 flex items-center justify-between text-[11px] text-[var(--blog-text-muted)]">
                        <time dateTime={item.published}>
                          {formatDate(item.published)}
                        </time>
                        <span className="font-semibold text-[var(--blog-accent)] group-hover:translate-x-0.5 transition-transform">
                          Read →
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Filterable & Paginated Complete Archive ── */}
      <section
        id="all-articles"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-2"
      >
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--blog-text)]">
              Explore Study Archive
            </h2>
            <p className="mt-1 text-sm text-[var(--blog-text-secondary)]">
              Filter by exam track or topic across {posts.length} verified English articles.
            </p>
          </div>
        </div>

        <Suspense
          fallback={
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="h-64 animate-pulse rounded-2xl bg-[var(--blog-surface)] border border-[var(--blog-border)]"
                />
              ))}
            </div>
          }
        >
          <BlogIndexFeed
            posts={posts}
            categories={categories}
            postsPerPage={POSTS_PER_PAGE}
          />
        </Suspense>
      </section>

      {/* ── Companion IOE PYQ Hub Callout ── */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/ioe"
          className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[var(--blog-border)] bg-[var(--blog-surface)] p-6 sm:p-7 shadow-2xs transition-all hover:border-[var(--blog-accent)]/50 hover:shadow-md"
        >
          <div className="flex items-start sm:items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--blog-accent-tint)] text-[var(--blog-accent)]">
              <GraduationCap className="h-6 w-6" />
            </span>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[var(--blog-text)] group-hover:text-[var(--blog-accent)] transition-colors">
                Looking for Engineering Past Papers? Visit the IOE Hub
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[var(--blog-text-secondary)]">
                Browse 80+ chapter-sorted Tribhuvan University IOE question banks, official syllabi, and exam blueprints for BCT, BCE, and BEX.
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--blog-accent)] shrink-0">
            Open IOE Hub <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      </section>
    </div>
  );
}
