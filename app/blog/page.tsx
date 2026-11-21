import { BlogFilter } from "@/components/blog-filter";
import { JigsawBanner } from "@/components/jigsaw";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { Kicker } from "@/components/ui";
import { articlePath, categoryPath, liveArticles, PLAIN_CATEGORIES } from "@/lib/articles";
import { formatDate } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = pageMeta({
  title: "Leadership Blog",
  description:
    "Essays from Steve Chua on trust, culture, identity, communication, and the inner work of leadership.",
  path: "/blog",
});

export default function BlogPage() {
  const articles = liveArticles("plain").map((article) => ({
    href: articlePath(article),
    title: article.title,
    excerpt: article.excerpt,
    category: article.category,
    author: article.author,
    date: formatDate(article.publishDate),
    image: article.heroImage,
  }));
  const categories = PLAIN_CATEGORIES.map((category) => ({
    label: category,
    href: categoryPath(category),
  }));

  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <JigsawBanner>
        <Kicker>Blog</Kicker>
        <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-tight font-medium md:text-6xl">
          Leadership, written plainly.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed">
          Notes from the coaching work: trust, culture, identity, and the habits that make a
          leader someone people can follow.
        </p>
      </JigsawBanner>
      <section className="mx-auto max-w-6xl px-5 py-12">
        <BlogFilter articles={articles} categories={categories} />
      </section>
    </>
  );
}
