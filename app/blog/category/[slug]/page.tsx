import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleGrid } from "@/components/article-card";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { Kicker } from "@/components/ui";
import {
  categoryBySlug,
  categoryPath,
  categorySlug,
  liveArticles,
  PLAIN_CATEGORIES,
} from "@/lib/articles";
import { pageMeta } from "@/lib/seo";

export const revalidate = 3600;

export function generateStaticParams() {
  return PLAIN_CATEGORIES.map((category) => ({ slug: categorySlug(category) }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categoryBySlug(slug);
  if (!category) return {};
  return pageMeta({
    title: category,
    description: `Leadership essays by Steve Chua on ${category}.`,
    path: categoryPath(category),
  });
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categoryBySlug(slug);
  if (!category) notFound();
  const articles = liveArticles("plain").filter((article) => article.category === category);

  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: category, path: categoryPath(category) },
        ])}
      />
      <header className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <Kicker>
            <Link href="/blog" className="hover:underline">
              Blog
            </Link>
          </Kicker>
          <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-tight font-medium md:text-6xl">
            {category}
          </h1>
        </div>
      </header>
      <section className="mx-auto max-w-6xl px-5 py-12">
        {articles.length > 0 ? (
          <ArticleGrid articles={articles} />
        ) : (
          <p className="text-lg text-ink/75">No published essays in this category.</p>
        )}
      </section>
    </>
  );
}
