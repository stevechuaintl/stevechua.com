import Link from "next/link";
import { ArticleGrid } from "@/components/article-card";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { Kicker } from "@/components/ui";
import { categoryPath, liveArticles, PLAIN_CATEGORIES } from "@/lib/articles";
import { pageMeta } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = pageMeta({
  title: "Leadership Blog",
  description:
    "Essays from Steve Chua on trust, culture, identity, communication, and the inner work of leadership.",
  path: "/blog",
});

export default function BlogPage() {
  const articles = liveArticles("plain");
  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <header className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <Kicker>Blog</Kicker>
          <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-tight font-medium md:text-7xl">
            Leadership, written plainly.
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink/80">
            Notes from the coaching work: trust, culture, identity, and the habits that make a
            leader someone people can follow.
          </p>
        </div>
      </header>
      <section className="mx-auto max-w-6xl px-5 py-12">
        <nav aria-label="Categories" className="flex flex-wrap gap-2">
          {PLAIN_CATEGORIES.map((category) => (
            <Link
              key={category}
              href={categoryPath(category)}
              className="border border-line bg-cream px-3 py-2 font-sans text-xs tracking-wide text-ink hover:border-olive"
            >
              {category}
            </Link>
          ))}
        </nav>
        <div className="mt-10">
          {articles.length > 0 ? (
            <ArticleGrid articles={articles} />
          ) : (
            <p className="max-w-xl text-lg leading-relaxed text-ink/75">
              New essays are published on this page. Choose a topic above to browse by category.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
