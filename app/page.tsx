import Link from "next/link";
import { ArticleGrid } from "@/components/article-card";
import { ContactLink } from "@/components/contact-provider";
import { Portrait } from "@/components/portrait";
import { Testimonials } from "@/components/testimonials";
import { ButtonLink, Kicker } from "@/components/ui";
import { RichText } from "@/components/rich-text";
import { liveArticles } from "@/lib/articles";
import { anchorId, arrowLinks, buttonLabel, firstSentence, getCopy, titledItem } from "@/lib/copy";
import { audibleLabel } from "@/lib/format";
import { getPodcast } from "@/lib/podcast";
import { pageMeta } from "@/lib/seo";
import { headshot, inquiryTypes, productById } from "@/lib/site";

export const revalidate = 3600;

const copy = getCopy();
const COACHING = "one-on-one-coaching";

export const metadata = pageMeta({
  title: `${copy.sitewide.name} · ${copy.sitewide.title}`,
  description: copy.sitewide.metaDescription,
  path: "/",
  image: headshot.src,
  absolute: true,
});

export default async function HomePage() {
  const plain = liveArticles("plain");
  const featured = plain.filter((article) => article.featured);
  const featuredSlugs = new Set(featured.map((article) => article.slug));
  const latest = plain.filter((article) => !featuredSlugs.has(article.slug)).slice(0, 6);
  const podcast = await getPodcast();
  const latestEpisode = podcast.episodes[0];
  const explore = arrowLinks(copy.home.hero.fields["secondary link"] || "Explore coaching → /coaching")[0];
  const audiobook = productById("free-to-be-me-audiobook");
  const label = audibleLabel(audiobook.audibleReleaseDate || "2026-11-29");
  const cards = inquiryTypes.map((type, index) => ({
    ...type,
    ...titledItem(copy.home.inquiry.items[index] || `**${type.label}**`),
  }));

  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-12 md:py-24">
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
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ContactLink inquiryType={COACHING}>{buttonLabel(copy.home.hero.fields.button)}</ContactLink>
              {explore ? (
                <Link href={explore.href} className="font-sans text-sm text-olive-deep underline-offset-4 hover:underline">
                  {explore.label}
                </Link>
              ) : null}
            </div>
          </div>
          <div className="md:col-span-5">
            <Portrait
              image={headshot}
              priority
              sizes="(min-width: 768px) 420px, 100vw"
              className="aspect-[4/5] w-full"
            />
            <p className="mt-3 font-sans text-xs tracking-[0.16em] text-taupe-deep uppercase">Claremont, California</p>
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

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-serif text-4xl font-medium md:text-5xl">How Steve works with leaders</h2>
          <div className="mt-10 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => (
              <article key={card.value} className="flex flex-col bg-paper p-6">
                <h3 className="font-serif text-2xl font-medium">{card.label}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink/75">{card.body}</p>
                <div className="mt-6 flex flex-col items-start gap-3">
                  <ContactLink inquiryType={card.value} tone="ink" className="px-4 py-2">
                    Contact Steve
                  </ContactLink>
                  {card.href ? (
                    <Link href={card.href} className="font-sans text-sm text-olive-deep underline-offset-4 hover:underline">
                      Speaking
                    </Link>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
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
      </section>

      {copy.home.heart.fields.body ? (
        <section className="border-t border-line bg-cream">
          <p className="mx-auto max-w-3xl px-5 py-16 text-lg leading-relaxed text-ink/80">
            <RichText text={copy.home.heart.fields.body} />
          </p>
        </section>
      ) : null}

      <Testimonials
        quotes={copy.quotes}
        note={copy.sitewide.confidentiality}
        button={buttonLabel(copy.home.closing.fields.button)}
        inquiryType={COACHING}
      />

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

      <section className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-12 md:flex-row md:items-center">
          <div>
            <Kicker>Podcast</Kicker>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink/80">
              <RichText text={firstSentence(copy.podcast.fields.body || "")} />
            </p>
            {latestEpisode ? (
              <p className="mt-3 text-ink/70">
                Latest:{" "}
                <a href={latestEpisode.link} className="underline-offset-4 hover:underline">
                  {latestEpisode.title}
                </a>
              </p>
            ) : null}
          </div>
          <Link href="/podcast" className="font-sans text-sm text-olive-deep underline-offset-4 hover:underline">
            Listen to the podcast
          </Link>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="font-serif text-4xl font-medium md:text-5xl">Books & courses</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <article className="border border-line bg-cream p-8">
              <p className="font-sans text-xs tracking-[0.16em] text-olive uppercase">{label}</p>
              <h3 className="mt-3 font-serif text-3xl font-medium">
                <span translate="no">Free To Be Me</span>
              </h3>
              <p className="mt-3 leading-relaxed text-ink/75">
                Audiobook narrated by Steve. ${audiobook.price?.toFixed(2)} · {audiobook.duration}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {(audiobook.purchase?.buttons ?? []).map((button) => (
                  <ButtonLink key={button.href} href={button.href} tone="ink">
                    {button.label}
                  </ButtonLink>
                ))}
                <ButtonLink href="/resources/spiritual/free-to-be-me" tone="ghost">
                  About the book
                </ButtonLink>
              </div>
            </article>
            <article className="border border-line p-8">
              <h3 className="font-serif text-3xl font-medium">
                <span translate="no">Identity Encounter</span>
              </h3>
              <p className="mt-3 leading-relaxed text-ink/75">
                A seven-session course in English, with a Chinese-language edition on the way.
              </p>
              <div className="mt-6">
                <ButtonLink href="/resources/spiritual/identity-encounter" tone="ghost">
                  Identity Encounter
                </ButtonLink>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-ink text-cream">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-20 md:flex-row md:items-end">
          <div>
            <h2 className="font-serif text-5xl leading-tight font-medium">{copy.home.closing.fields.heading}</h2>
            <p className="mt-4 max-w-lg text-lg text-cream/75">{copy.home.closing.fields.body}</p>
          </div>
          <ContactLink tone="gold" inquiryType={COACHING}>
            {buttonLabel(copy.home.closing.fields.button)}
          </ContactLink>
        </div>
      </section>
    </>
  );
}
