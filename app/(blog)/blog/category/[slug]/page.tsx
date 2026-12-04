import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { getCategories, getPostsByCategory } from "@/lib/blog/posts";
import { generateCategoryMetadata } from "@/lib/blog/seo";
import { getCategoryAccent, getCategoryDescription } from "@/lib/blog/categories";
import { SITE_URL } from "@/lib/site-config";
import { generateBreadcrumbSchema } from "@/lib/blog/schema";
import { BlogPagination } from "@/components/blog/BlogPagination";
import { Breadcrumb } from "@/components/blog/Breadcrumb";

export const revalidate = 86400; // 24 hours

const POSTS_PER_PAGE = 10;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories
    .filter((category) => category.count > 0)
    .map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const categories = await getCategories();
  const category = categories.find((c) => c.slug === slug);
  if (!category) return {};
  return generateCategoryMetadata(category);
}

const OLD_SLUG_REDIRECTS: Record<string, string> = {
  see: "class-10",
  ble: "class-8",
  "class-10-see": "class-10",
  "class-8-ble": "class-8",
};

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;

  if (OLD_SLUG_REDIRECTS[slug]) {
    redirect(`/blog/category/${OLD_SLUG_REDIRECTS[slug]}`);
  }

  const categories = await getCategories();
  const category = categories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const allPosts = await getPostsByCategory(slug);
  const totalPosts = allPosts.length;

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Blog", url: `${SITE_URL}/blog` },
    { name: category.name, url: `${SITE_URL}/blog/category/${category.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-4 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: "Blog", href: "/blog" },
            { label: category.name, href: `/blog/category/${category.slug}` },
          ]}
        />

        <header className="mt-6 rounded-3xl border border-[var(--blog-border)] bg-gradient-to-b from-[var(--blog-surface)] to-[var(--blog-bg)] p-8 sm:p-10 shadow-xs">
          <span
            className="inline-flex items-center rounded-full px-3.5 py-1 text-xs font-semibold tracking-wide"
            style={{
              backgroundColor: `color-mix(in srgb, ${getCategoryAccent(category.slug)} 15%, transparent)`,
              color: getCategoryAccent(category.slug),
            }}
          >
            {category.name}
          </span>
          <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--blog-text)]">
            {category.name} Articles
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[var(--blog-text-secondary)] max-w-3xl leading-relaxed">
            {getCategoryDescription(category.slug)}
          </p>
          <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[var(--blog-text-muted)]">
            <span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: getCategoryAccent(category.slug) }} />
            <span>{totalPosts} article{totalPosts !== 1 ? "s" : ""} in this archive</span>
          </div>
        </header>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {allPosts.length > 0 ? (
          <Suspense
            fallback={
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="h-72 animate-pulse rounded-2xl bg-[var(--blog-surface)] border border-[var(--blog-border)]"
                  />
                ))}
              </div>
            }
          >
            <BlogPagination posts={allPosts} postsPerPage={POSTS_PER_PAGE} />
          </Suspense>
        ) : (
          <div className="rounded-xl border border-[var(--blog-border)] bg-[var(--blog-surface)] p-12 text-center">
            <p className="text-[var(--blog-text-secondary)]">
              No articles found in this category yet.
            </p>
            <Link
              href="/blog"
              className="mt-4 inline-block text-[var(--blog-accent)] hover:underline"
            >
              Back to blog home
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
