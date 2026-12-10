import Link from "next/link";
import Image from "next/image";
import { MDXRemote } from "next-mdx-remote/rsc";
import {
  articlePath,
  categoryPath,
  liveArticles,
  seriesNeighbors,
  type Article,
} from "@/lib/articles";
import { formatDate } from "@/lib/format";
import { absoluteUrl, headshot, personJsonLd } from "@/lib/site";
import { ArticleCard } from "@/components/article-card";
import { JigsawBanner } from "@/components/jigsaw";
import { JsonLd, breadcrumb } from "@/components/json-ld";

export function ArticleView({ article }: { article: Article }) {
  const neighbors = seriesNeighbors(article);
  const related = liveArticles(article.glass)
    .filter((item) => item.category === article.category && item.slug !== article.slug)
    .slice(0, 3);
  const path = articlePath(article);
  const sectionName = article.glass === "plain" ? "Blog" : "Faith & Ministry";
  const sectionPath = article.glass === "plain" ? "/blog" : "/faith";

  const posting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishDate,
    author: { "@id": personJsonLd["@id"] },
    mainEntityOfPage: article.canonical || absoluteUrl(path),
    image: article.heroImage ? absoluteUrl(article.heroImage) : absoluteUrl(headshot.src),
    articleSection: article.category,
  };

  return (
    <article>
      <JsonLd data={posting} />
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: sectionName, path: sectionPath },
          { name: article.title, path },
        ])}
      />
      <JigsawBanner>
        <p className="font-sans text-xs font-medium tracking-[0.18em] uppercase">
          {article.glass === "plain" ? (
            <Link href={categoryPath(article.category)} className="hover:underline">
              {article.category}
            </Link>
          ) : (
            <Link href="/faith" className="hover:underline">
              Faith
            </Link>
          )}
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-[1.05] font-medium md:text-5xl">{article.title}</h1>
      </JigsawBanner>
      <header className="border-b border-line">
        <div className="mx-auto max-w-3xl px-5 py-10">
          <p className="text-xl leading-relaxed text-ink/80">{article.excerpt}</p>
          <p className="mt-6 flex items-center gap-3 font-sans text-sm text-taupe-deep">
            <Image
              src={headshot.square.src}
              alt=""
              width={headshot.square.width}
              height={headshot.square.height}
              sizes="32px"
              className="size-8 rounded-full object-cover"
            />
            <span>
              <span translate="no">{article.author}</span> · {formatDate(article.publishDate)}
              {article.series ? ` · ${article.series.name}, part ${article.series.part}` : ""}
            </span>
          </p>
        </div>
      </header>

      {article.heroImage && (
        <div className="mx-auto max-w-5xl px-5 pt-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={article.heroImage} alt="" className="max-h-[32rem] w-full object-cover" />
        </div>
      )}

      {article.pullQuotes && article.pullQuotes.length > 0 && (
        <div className="mx-auto grid max-w-5xl gap-4 px-5 pt-10 md:grid-cols-3">
          {article.pullQuotes.slice(0, 3).map((quote) => (
            <blockquote key={quote} className="border-t-2 border-gold bg-cream px-5 py-6">
              <p className="font-serif text-2xl leading-snug font-medium text-ink">{quote}</p>
            </blockquote>
          ))}
        </div>
      )}

      <div className="mx-auto max-w-3xl px-5 py-12">
        <div className="prose prose-article prose-lg max-w-none prose-headings:font-serif prose-headings:font-medium prose-a:text-olive-deep prose-blockquote:border-gold">
          <MDXRemote source={article.body} />
        </div>

        {(neighbors.previous || neighbors.next) && (
          <nav className="mt-14 grid gap-4 border-t border-line pt-8 sm:grid-cols-2" aria-label="Series">
            {neighbors.previous ? (
              <Link href={articlePath(neighbors.previous)} className="hover:text-olive-deep">
                <span className="block font-sans text-xs tracking-[0.16em] text-taupe-deep uppercase">Previous</span>
                <span className="mt-1 block font-serif text-2xl">{neighbors.previous.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {neighbors.next && (
              <Link href={articlePath(neighbors.next)} className="sm:text-right hover:text-olive-deep">
                <span className="block font-sans text-xs tracking-[0.16em] text-taupe-deep uppercase">Next</span>
                <span className="mt-1 block font-serif text-2xl">{neighbors.next.title}</span>
              </Link>
            )}
          </nav>
        )}
      </div>

      {related.length > 0 && (
        <section className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <h2 className="font-serif text-4xl font-medium">More in {article.category}</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {related.map((item) => (
                <ArticleCard key={item.slug} article={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
