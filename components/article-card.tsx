import Link from "next/link";
import { articlePath, categoryPath, type Article } from "@/lib/articles";
import { formatDate } from "@/lib/format";

export function ArticleCard({ article }: { article: Article }) {
  const href = articlePath(article);
  return (
    <article className="flex h-full flex-col border border-line bg-cream">
      {article.heroImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={article.heroImage} alt="" className="aspect-[16/10] w-full object-cover" />
      )}
      <div className="flex flex-1 flex-col p-6">
        <p className="font-sans text-[11px] font-medium tracking-[0.16em] text-olive uppercase">
          {article.glass === "plain" ? (
            <Link href={categoryPath(article.category)} className="hover:underline">
              {article.category}
            </Link>
          ) : (
            article.category
          )}
        </p>
        <h3 className="mt-3 font-serif text-[1.85rem] leading-tight font-medium">
          <Link href={href} className="hover:text-olive-deep">
            {article.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-4 flex-1 leading-relaxed text-ink/80">{article.excerpt}</p>
        <p className="mt-6 font-sans text-xs tracking-wide text-taupe-deep">
          <span translate="no">{article.author}</span> · {formatDate(article.publishDate)}
        </p>
      </div>
    </article>
  );
}

export function ArticleGrid({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return null;
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {articles.map((article) => (
        <ArticleCard key={article.slug} article={article} />
      ))}
    </div>
  );
}
