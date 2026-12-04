import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getTags, getPostsByTag } from "@/lib/blog/posts";
import { generateTagMetadata } from "@/lib/blog/seo";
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
  return (await getTags())
    .filter((tag) => tag.count > 0)
    .map((tag) => ({ slug: tag.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const tags = await getTags();
  const tag = tags.find((t) => t.slug === slug);
  if (!tag) return {};
  return generateTagMetadata(tag);
}

export default async function TagPage({ params }: PageProps) {
  const { slug } = await params;
  const tags = await getTags();
  const tag = tags.find((t) => t.slug === slug);

  if (!tag) {
    notFound();
  }

  const allPosts = await getPostsByTag(tag.name);
  const totalPosts = allPosts.length;

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Blog", url: `${SITE_URL}/blog` },
    { name: tag.name, url: `${SITE_URL}/blog/tag/${tag.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: "Blog", href: "/blog" },
            { label: `#${tag.name}`, href: `/blog/tag/${tag.slug}` },
          ]}
        />

        <div className="mt-8">
          <span className="inline-flex items-center rounded-full bg-[var(--blog-accent-light)] px-3 py-1 text-sm font-medium text-[var(--blog-accent)]">
            Tag
          </span>
          <h1 className="mt-4 text-4xl font-bold text-[var(--blog-text)]">
            #{tag.name}
          </h1>
          <p className="mt-3 text-lg text-[var(--blog-text-secondary)]">
            {totalPosts} article{totalPosts !== 1 ? "s" : ""} tagged with #{tag.name}.
          </p>
        </div>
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
              No articles found with this tag yet.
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
