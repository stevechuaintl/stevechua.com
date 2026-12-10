import { notFound, redirect } from "next/navigation";
import { ArticleView } from "@/components/article-view";
import {
  articlePath,
  getAllArticles,
  getArticle,
  isLive,
  isRenderable,
  visibility,
} from "@/lib/articles";
import { pageMeta } from "@/lib/seo";

export const revalidate = 3600;
export const dynamicParams = true;

export function generateStaticParams() {
  return getAllArticles()
    .filter((article) => article.glass === "stained" && isLive(article))
    .map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article || !isRenderable(article)) return {};
  return pageMeta({
    title: article.title,
    description: article.excerpt,
    path: articlePath(article),
    image: article.heroImage || "/images/net/Sunset-through-the-trees-616806.jpg",
    noindex: visibility(article) === "unlisted",
    type: "article",
  });
}

export default async function FaithArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  if (article.glass !== "stained") {
    if (isRenderable(article)) redirect(articlePath(article));
    notFound();
  }
  if (!isRenderable(article)) notFound();
  return <ArticleView article={article} />;
}
