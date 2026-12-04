import { getAllPosts } from "@/lib/blog/posts";
import { formatDate } from "@/lib/blog/utils";
import { IOE_UI_VISIBLE } from "@/lib/ioe/config";
import LatestWritingClient, {
  type LatestPostSummary,
} from "./LatestWritingClient";

export default async function LatestWriting() {
  const allPosts = await getAllPosts();
  const indexablePosts = allPosts.filter((p) => !p.noindex);
  const preferredPosts = indexablePosts.filter(
    (p) => !/(^|-)result(-|$)/i.test(p.slug) && !/essay/i.test(p.slug)
  );
  const posts = (
    preferredPosts.length >= 3 ? preferredPosts : indexablePosts
  ).slice(0, 3);

  if (posts.length === 0 && !IOE_UI_VISIBLE) return null;

  const summaries: LatestPostSummary[] = posts.map((post) => ({
    slug: post.slug,
    category: post.category,
    title: post.title,
    description: post.description,
    dateLabel: formatDate(post.published),
    readingTime: post.readingTime,
  }));

  return <LatestWritingClient posts={summaries} ioeVisible={IOE_UI_VISIBLE} />;
}
