import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getArchiveYears, getPostsByYear } from "@/lib/blog/posts";
import { generateArchiveMetadata } from "@/lib/blog/seo";
import { SITE_URL } from "@/lib/site-config";
import { generateBreadcrumbSchema } from "@/lib/blog/schema";
import { BlogPagination } from "@/components/blog/BlogPagination";
import { Breadcrumb } from "@/components/blog/Breadcrumb";

export const revalidate = 86400; // 24 hours

const POSTS_PER_PAGE = 10;

interface PageProps {
  params: Promise<{ year: string }>;
}

export async function generateStaticParams() {
  return (await getArchiveYears()).map((archive) => ({ year: archive.year }));
}

export async function generateMetadata({ params }: PageProps) {
  const { year } = await params;
  const metadata = generateArchiveMetadata(year);
  return { ...metadata, robots: { index: false, follow: true } };
}

export default async function ArchivePage({ params }: PageProps) {
  const { year } = await params;
  const archives = await getArchiveYears();
  const archive = archives.find((a) => a.year === year);

  if (!archive) {
    notFound();
  }

  const allPosts = await getPostsByYear(year);
  const totalPosts = allPosts.length;

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Blog", url: `${SITE_URL}/blog` },
    { name: year, url: `${SITE_URL}/blog/archive/${year}` },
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
            { label: year, href: `/blog/archive/${year}` },
          ]}
        />

        <div className="mt-8">
          <h1 className="text-4xl font-bold text-[var(--blog-text)]">
            Archive {year}
          </h1>
          <p className="mt-3 text-lg text-[var(--blog-text-secondary)]">
            {totalPosts} article{totalPosts !== 1 ? "s" : ""} published in {year}.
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
              No articles found for this year.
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
