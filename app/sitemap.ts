import { MetadataRoute } from "next";
import {
  getAllPosts,
  getCategories,
} from "@/lib/blog/posts";
import { getCategorySlug } from "@/lib/blog/categories";
import { SITE_URL } from "@/lib/site-config";
import { IOE_ENABLED } from "@/lib/ioe/config";
import {
  getAllPrograms,
  findCatalogSubject,
  getSubjectPrimaryPath,
} from "@/lib/ioe/data";
import { hasQuestionBankForSubject } from "@/lib/ioe/server-helpers";

const REDIRECTING_CATEGORY_SLUGS = new Set([
  "see",
  "ble",
  "class-10-see",
  "class-8-ble",
]);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();
  const categories = await getCategories();

  const latestUpdate = posts.reduce(
    (max, p) => Math.max(max, new Date(p.updated).getTime()),
    0
  );
  const blogLastModified = latestUpdate ? new Date(latestUpdate) : undefined;
  const categoryLastModified = new Map<string, number>();
  for (const p of posts) {
    const slug = getCategorySlug(p.category);
    const t = new Date(p.updated).getTime();
    categoryLastModified.set(slug, Math.max(categoryLastModified.get(slug) ?? 0, t));
  }

  const postUrls = posts
    .filter((post) => !post.noindex)
    .map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.updated),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

  const categoryUrls = categories
    .filter((category) => category.count > 0 && !REDIRECTING_CATEGORY_SLUGS.has(category.slug))
    .map((category) => ({
      url: `${SITE_URL}/blog/category/${category.slug}`,
      lastModified: categoryLastModified.has(category.slug)
        ? new Date(categoryLastModified.get(category.slug)!)
        : blogLastModified,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    }));

  let ioeUrls: MetadataRoute.Sitemap = [];
  if (IOE_ENABLED) {
    const programs = getAllPrograms();

    // 1. Core portal & archive index
    const coreUrls = [
      {
        url: `${SITE_URL}/ioe`,
        changeFrequency: "weekly" as const,
        priority: 0.9,
      },
      {
        url: `${SITE_URL}/ioe/about`,
        changeFrequency: "yearly" as const,
        priority: 0.4,
      },
      {
        url: `${SITE_URL}/ioe/all`,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      },
      {
        url: `${SITE_URL}/ioe/other-programs`,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      },
    ];

    // 2. Program Mega-Hub pages for all 12 engineering disciplines
    const programUrls = programs.map((program) => ({
      url: `${SITE_URL}/ioe/${program.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }));

    // 3. Individual subject pages with interactive PYQ question banks
    // (Semester directory pages and PDF-only stubs are omitted and marked noindex,follow.)
    const subjectPaths = programs.flatMap((program) =>
      Object.entries(program.semesters).flatMap(([, subjects]) =>
        subjects
          .filter(
            (subject) =>
              Boolean(findCatalogSubject(subject.title)) &&
              hasQuestionBankForSubject(subject.title)
          )
          .map((subject) => getSubjectPrimaryPath(subject.title))
      )
    );
    const subjectUrls = [...new Set(subjectPaths)].map((path) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

    ioeUrls = [...coreUrls, ...programUrls, ...subjectUrls];
  }

  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: blogLastModified,
      changeFrequency: "daily",
      priority: 0.9,
    },
    ...["about", "contact", "author", "privacy", "terms", "disclaimer"].map((page) => ({
      url: `${SITE_URL}/blog/${page}`,
      changeFrequency: "yearly" as const,
      priority: page === "about" || page === "contact" ? 0.4 : 0.2,
    })),
    ...postUrls,
    ...categoryUrls,
    ...ioeUrls,
  ];
}
