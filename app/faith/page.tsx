import Image from "next/image";
import Link from "next/link";
import { ArticleGrid } from "@/components/article-card";
import { JigsawBanner } from "@/components/jigsaw";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { RichText } from "@/components/rich-text";
import { liveArticles } from "@/lib/articles";
import { formatUsd } from "@/lib/commerce";
import { arrowLinks, firstSentence, getCopy } from "@/lib/copy";
import { pageMeta } from "@/lib/seo";
import { productById } from "@/lib/site";

export const revalidate = 3600;

const copy = getCopy();
const audio = productById("free-to-be-me-audiobook");
const cover = audio.cover || "/images/book/free-to-be-me-audiobook-cover.jpg";

export const metadata = pageMeta({
  title: "Faith & Ministry",
  description: copy.faith.hero.fields.body || copy.faith.hero.paragraphs[0] || "",
  path: "/faith",
  image: "/images/net/Sunset-through-the-trees-616806.jpg",
});

export default function FaithPage() {
  const articles = liveArticles("stained");
  const identity = productById("identity-encounter");
  const links = arrowLinks(copy.faith.ministry.fields.links || "");

  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Faith & Ministry", path: "/faith" },
        ])}
      />
      <JigsawBanner>
        <p className="font-sans text-xs font-medium tracking-[0.2em] text-[#c6d36a] uppercase">Faith and ministry</p>
        <h1 className="mt-4 font-serif text-5xl leading-[1.02] font-medium md:text-6xl">{copy.faith.hero.fields.h1}</h1>
      </JigsawBanner>
      <section className="border-b border-line bg-[#f3ebe1]">
        <div className="mx-auto max-w-3xl space-y-4 px-5 py-14 text-xl leading-relaxed text-ink/80">
          {copy.faith.hero.fields.body ? (
            <p>
              <RichText text={copy.faith.hero.fields.body} />
            </p>
          ) : null}
          {copy.faith.hero.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>
              <RichText text={paragraph} />
            </p>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-16">
        <h2 className="font-serif text-4xl font-medium">{copy.faith.ministry.heading}</h2>
        <div className="mt-6 space-y-4 text-lg leading-relaxed">
          {copy.faith.ministry.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>
              <RichText text={paragraph} />
            </p>
          ))}
        </div>
        {links.length > 0 ? (
          <ul className="mt-6 space-y-2">
            {links.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-olive-deep underline-offset-4 hover:underline">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </section>

      <section className="border-y border-line bg-[#f3ebe1]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2">
          <Image src={cover} alt="Cover of the Free To Be Me audiobook" width={500} height={500} className="h-auto w-full max-w-sm" />
          <div>
            <h2 className="font-serif text-4xl font-medium">{copy.faith.book.heading}</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/80">{firstSentence(copy.book.about.paragraphs[0] || "")}</p>
            {audio.price != null ? <p className="mt-4 font-serif text-3xl">{formatUsd(audio.price)} audiobook</p> : null}
            <p className="mt-6">
              <Link href="/resources/spiritual/free-to-be-me" className="font-sans text-sm text-olive-deep underline-offset-4 hover:underline">
                {copy.faith.book.heading}
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-16">
        <h2 className="font-serif text-4xl font-medium">{copy.faith.identity.heading}</h2>
        {identity.description ? <p className="mt-4 text-lg leading-relaxed text-ink/80">{identity.description}</p> : null}
        <p className="mt-6">
          <Link
            href="/resources/spiritual/identity-encounter"
            className="font-sans text-sm text-olive-deep underline-offset-4 hover:underline"
          >
            {copy.faith.identity.heading}
          </Link>
        </p>
      </section>

      <section className="border-t border-line bg-cream/50">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-serif text-4xl font-medium">{copy.faith.articles.fields.heading || "Faith articles"}</h2>
          <div className="mt-8">
            <ArticleGrid articles={articles} />
          </div>
        </div>
      </section>
    </>
  );
}
