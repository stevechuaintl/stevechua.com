import Image from "next/image";
import Link from "next/link";
import { ArticleGrid } from "@/components/article-card";
import { ContactLink } from "@/components/contact-provider";
import { Testimonials } from "@/components/testimonials";
import { Kicker } from "@/components/ui";
import { RichText } from "@/components/rich-text";
import { liveArticles } from "@/lib/articles";
import { anchorId, firstSentence, getCopy, imagePaths } from "@/lib/copy";
import { getPodcast } from "@/lib/podcast";
import { pageMeta } from "@/lib/seo";

export const revalidate = 3600;

const copy = getCopy();

export const metadata = pageMeta({
  title: `${copy.sitewide.name} · ${copy.sitewide.title}`,
  description: copy.sitewide.metaDescription,
  path: "/",
  absolute: true,
});

export default async function HomePage() {
  const plain = liveArticles("plain");
  const featured = plain.filter((article) => article.featured);
  const featuredSlugs = new Set(featured.map((article) => article.slug));
  const latest = plain.filter((article) => !featuredSlugs.has(article.slug)).slice(0, 6);
  const podcast = await getPodcast();
  const latestEpisode = podcast.episodes[0];
  const portrait = imagePaths(copy.aboutPhotos.fields.Primary || "")[0] || "/images/net/_G0A5537.jpeg";

  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl items-end gap-10 px-5 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-7">
            <Kicker>{copy.home.hero.fields.eyebrow}</Kicker>
            <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-[0.95] font-medium tracking-tight md:text-7xl">
              {copy.home.hero.fields.h1}
            </h1>
            <p className="mt-6 max-w-xl font-sans text-sm tracking-wide text-olive-deep uppercase">
              {copy.sitewide.brandLine}
            </p>
            <p className="mt-6 max-w-xl text-xl leading-relaxed text-ink/80">
              <RichText text={copy.home.hero.fields.body || ""} />
            </p>
            <div className="mt-8">
              <ContactLink>{copy.home.hero.fields.button}</ContactLink>
            </div>
          </div>
          <div className="md:col-span-5">
            <Image
              src={portrait}
              alt="Steve Chua"
              width={2500}
              height={1674}
              priority
              className="h-auto w-full object-cover"
            />
            <p className="mt-3 font-sans text-xs tracking-[0.16em] text-taupe-deep uppercase">
              Claremont, California
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-cream">
        <div className="mx-auto max-w-3xl px-5 py-16">
          <h2 className="font-serif text-4xl font-medium md:text-5xl">{copy.home.identity.fields.heading}</h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/80">
            <RichText text={copy.home.identity.fields.body || ""} />
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex items-end justify-between gap-6">
          <h2 className="font-serif text-4xl font-medium md:text-5xl">{copy.home.focusesHeading}</h2>
          <Link href="/coaching" className="hidden font-sans text-sm text-olive-deep underline-offset-4 hover:underline sm:inline">
            The full approach
          </Link>
        </div>
        <ol className="mt-10 grid gap-px bg-line sm:grid-cols-2">
          {copy.coaching.focuses.map((focus, index) => (
            <li key={focus.heading} className="bg-paper">
              <Link href={`/coaching#${anchorId(focus.heading)}`} className="block p-6 hover:bg-cream md:p-8">
                <p className="font-sans text-xs text-gold">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-serif text-3xl font-medium">{focus.heading}</h3>
                <p className="mt-2 leading-relaxed text-ink/75">{firstSentence(focus.paragraphs[0] || "")}</p>
              </Link>
            </li>
          ))}
        </ol>
        {copy.home.heart.fields.body ? (
          <p className="mt-12 max-w-3xl text-lg leading-relaxed text-ink/80">
            <RichText text={copy.home.heart.fields.body} />
          </p>
        ) : null}
      </section>

      <Testimonials quotes={copy.quotes} note={copy.sitewide.confidentiality} button={copy.home.hero.fields.button} />

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-12">
        <div className="md:col-span-5">
          <Image
            src="/images/net/REBRANDupdated.jpg"
            alt="Cover art for Transformational Leadership: From the Insight Out"
            width={1400}
            height={1400}
            className="h-auto w-full max-w-sm"
          />
        </div>
        <div className="md:col-span-7">
          <Kicker>Podcast</Kicker>
          <h2 className="mt-3 font-serif text-4xl font-medium md:text-5xl">{copy.podcast.fields.h1}</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink/80">
            <RichText text={firstSentence(copy.podcast.fields.body || "")} />
          </p>
          {latestEpisode ? (
            <p className="mt-6 border-l-2 border-gold pl-4">
              <span className="block font-sans text-xs tracking-[0.16em] text-taupe-deep uppercase">Latest episode</span>
              <a href={latestEpisode.link} className="mt-1 block font-serif text-2xl hover:text-olive-deep">
                {latestEpisode.title}
              </a>
            </p>
          ) : null}
          <div className="mt-8">
            <Link href="/podcast" className="font-sans text-sm text-olive-deep underline-offset-4 hover:underline">
              Listen to the podcast
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-cream/60">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="font-serif text-4xl font-medium">{copy.home.articlesHeading}</h2>
          {featured.length > 0 ? (
            <div className="mt-8">
              <ArticleGrid articles={featured} />
            </div>
          ) : null}
          {latest.length > 0 ? (
            <div className={featured.length ? "mt-12" : "mt-8"}>
              <ArticleGrid articles={latest} />
            </div>
          ) : null}
          <p className="mt-8">
            <Link href="/blog" className="font-sans text-sm text-olive-deep underline-offset-4 hover:underline">
              View all articles
            </Link>
          </p>
        </div>
      </section>

      <section className="bg-ink text-cream">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-20 md:flex-row md:items-end">
          <div>
            <h2 className="font-serif text-5xl leading-tight font-medium">{copy.home.closing.fields.heading}</h2>
            <p className="mt-4 max-w-lg text-lg text-cream/75">{copy.home.closing.fields.body}</p>
          </div>
          <ContactLink tone="gold">{copy.home.closing.fields.button}</ContactLink>
        </div>
      </section>
    </>
  );
}
