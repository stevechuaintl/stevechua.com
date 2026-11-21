import Image from "next/image";
import Link from "next/link";
import { ContactLink } from "@/components/contact-provider";
import { FeaturedThemes } from "@/components/featured-themes";
import { JigsawBoard } from "@/components/jigsaw";
import { LiteYouTube } from "@/components/lite-youtube";
import { Testimonials } from "@/components/testimonials";
import { ButtonLink } from "@/components/ui";
import { RichText } from "@/components/rich-text";
import { articlePath, liveArticles } from "@/lib/articles";
import { anchorId, arrowLinks, buttonLabel, firstSentence, getCopy, titledItem } from "@/lib/copy";
import { formatDate } from "@/lib/format";
import { pageMeta } from "@/lib/seo";
import { headshot, productById } from "@/lib/site";

export const revalidate = 3600;

const copy = getCopy();
const COACHING = "one-on-one-coaching";
const EXTEND = {
  youtube: "q3alCt2x09c",
  title: "How Your Identity Is Either Healing Or Destroying Your Health",
  youtubeTitle: "Steve Chua: Why Fixing Your Body Without Fixing Your Identity Will Never Be Enough",
  spotify: "https://open.spotify.com/episode/6Lvwc0TD37Mfgoj3AVN3jf",
  mp3: "https://traffic.libsyn.com/secure/03add746-5496-41d9-bcc9-511a526491e9/Extend_-_Steve_Chua.mp3?dest-id=4758622",
};

const WAYS = [
  { value: "one-on-one-coaching" },
  { value: "small-group-workshops" },
  { value: "speaking", href: "/speaking" },
] as const;

const THEMES: [string, string][] = [
  ["Boundaries, Compassion, and Sustainable Service", "Boundaries"],
  ["Communication, Listening, and Understanding", "Communication"],
  ["Conflict, Accountability, and Repair", "Conflict"],
  ["Delegation, Empowerment, and Team Development", "Delegation"],
  ["Emotional Resilience, Recovery, and Perspective", "Resilience"],
  ["Habits, Focus, Capacity, and Personal Effectiveness", "Habits"],
  ["Identity, Self-Awareness, and Inner Leadership", "Identity"],
  ["Leadership Growth, Character, and Credibility", "Leadership"],
  ["Organizational Culture and Healthy Environments", "Culture"],
  ["Purpose, Calling, Career, and Contribution", "Purpose"],
  ["Trust, Relationships, and Connection", "Trust"],
  ["Vision, Strategy, Change, and Innovation", "Vision"],
];

export const metadata = pageMeta({
  title: `${copy.sitewide.name} · ${copy.sitewide.title}`,
  description: copy.sitewide.metaDescription,
  path: "/",
  image: headshot.src,
  absolute: true,
});

export default async function HomePage() {
  const plain = liveArticles("plain");
  const explore = arrowLinks(copy.home.hero.fields["secondary link"] || "Explore coaching → /coaching")[0];
  const audiobook = productById("free-to-be-me-audiobook");
  const cards = copy.home.inquiry.items.map((item, index) => ({
    ...WAYS[index],
    ...titledItem(item),
  }));
  const themes = THEMES.map(([category, label]) => ({
    id: label.toLowerCase(),
    label,
    articles: plain
      .filter((article) => article.category === category)
      .slice(0, 3)
      .map((article) => ({
        href: articlePath(article),
        title: article.title,
        excerpt: article.excerpt,
        author: article.author,
        date: formatDate(article.publishDate),
      })),
  })).filter((group) => group.articles.length > 0);

  return (
    <>
      <section className="jigsaw-stage jigsaw-home">
        <JigsawBoard variant="hero" />
        <div className="jigsaw-shade" />
        <div className="jigsaw-glow" />
        <div className="jigsaw-read" aria-hidden="true" />
        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pt-28 pb-16">
          <div className="hero-copy max-w-3xl">
            <Image
              src="/images/brand/tree-mark.png"
              alt=""
              width={1180}
              height={840}
              priority
              className="mb-6 h-16 w-auto"
            />
            <p className="font-sans text-xs font-medium tracking-[0.2em] text-[#c6d36a] uppercase">
              {copy.home.hero.fields.eyebrow}
            </p>
            <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-[0.95] font-medium tracking-tight text-[#f6f1e7] md:text-7xl">
              {copy.home.hero.fields.h1}
            </h1>
            <p className="mt-6 max-w-xl font-sans text-sm tracking-wide text-[#c6d36a] uppercase">
              {copy.sitewide.brandLine}
            </p>
            <p className="mt-6 max-w-xl text-xl leading-relaxed text-[#f6f1e7]">
              <RichText text={copy.home.hero.fields.body || ""} />
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ContactLink inquiryType={COACHING}>{buttonLabel(copy.home.hero.fields.button)}</ContactLink>
              {explore ? (
                <Link href={explore.href} className="font-sans text-sm text-[#c6d36a] underline-offset-4 hover:underline">
                  {explore.label}
                </Link>
              ) : null}
            </div>
            <p className="mt-6 font-sans text-xs tracking-[0.16em] text-[#c6d36a] uppercase">Claremont, California</p>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-[#f4f7ef]">
        <div className="mx-auto max-w-3xl px-5 py-16">
          <h2 className="font-serif text-4xl font-medium md:text-5xl">{copy.home.identity.fields.heading}</h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/80">
            <RichText text={copy.home.identity.fields.body || ""} />
          </p>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-serif text-4xl font-medium md:text-5xl">How to work with Steve</h2>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {cards.map((card) => (
              <article key={card.value} className="flex flex-col border border-line bg-paper p-6 shadow-[8px_8px_0_#143028]">
                <h3 className="font-serif text-3xl font-medium">{card.title || card.value}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink/75">{card.body}</p>
                <div className="mt-6 flex flex-col items-start gap-3">
                  <ContactLink inquiryType={card.value} tone="ink" className="px-4 py-2">
                    Contact Steve
                  </ContactLink>
                  {"href" in card && card.href ? (
                    <Link href={card.href} className="font-sans text-sm text-[#3e5a22] underline-offset-4 hover:underline">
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
          <h2 className="font-serif text-4xl font-medium md:text-5xl">{copy.home.work.fields.heading}</h2>
          <Link href="/coaching" className="hidden font-sans text-sm text-[#3e5a22] underline-offset-4 hover:underline sm:inline">
            The full approach
          </Link>
        </div>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink/80">{copy.home.work.fields.body}</p>
        <ol className="mt-10 grid gap-px bg-line sm:grid-cols-2">
          {copy.coaching.focuses.map((focus, index) => (
            <li key={focus.heading} className="bg-paper">
              <Link href={`/coaching#${anchorId(focus.heading)}`} className="block p-6 hover:bg-[#f4f7ef] md:p-8">
                <p className="font-sans text-xs text-[#6e8b3d]">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-serif text-3xl font-medium">{focus.heading}</h3>
                <p className="mt-2 leading-relaxed text-ink/75">
                  {focus.fields.card || firstSentence(focus.paragraphs[0] || "")}
                </p>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {copy.home.heart.fields.body ? (
        <section className="border-t border-line bg-[#143028] text-[#f6f1e7]">
          <p className="mx-auto max-w-3xl px-5 py-16 text-xl leading-relaxed">
            <RichText text={copy.home.heart.fields.body} />
          </p>
        </section>
      ) : null}

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="font-serif text-4xl font-medium md:text-5xl">{copy.home.discovering.fields.heading}</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/75">{copy.home.discovering.fields.body}</p>
          <ol className="mt-10 grid gap-6 md:grid-cols-2">
            {copy.home.discovering.items.map((item, index) => (
              <li key={item.slice(0, 24)} className="border-t-2 border-[#6e8b3d] pt-4">
                <p className="font-sans text-xs text-[#6e8b3d]">{String(index + 1).padStart(2, "0")}</p>
                <p className="mt-2 font-serif text-2xl leading-snug">{item}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Testimonials
        quotes={copy.quotes}
        note={copy.sitewide.confidentiality}
        button={buttonLabel(copy.home.closing.fields.button)}
        inquiryType={COACHING}
      />

      <section className="border-t border-line bg-[#f4f7ef]">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="flex items-end justify-between gap-6">
            <h2 className="font-serif text-4xl font-medium">From the essays</h2>
            <Link href="/blog" className="font-sans text-sm text-[#3e5a22] underline-offset-4 hover:underline">
              View all articles
            </Link>
          </div>
          <div className="mt-8">
            <FeaturedThemes groups={themes} />
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <p className="font-sans text-xs font-medium tracking-[0.2em] text-[#6e8b3d] uppercase">
            Extend podcast · Episode 163
          </p>
          <h2 className="mt-3 max-w-3xl font-serif text-4xl font-medium md:text-5xl">{EXTEND.title}</h2>
          <p className="mt-3 text-ink/70">Dr. Darshan Shah · May 12, 2026 · 55:43</p>
          <div className="mt-8 max-w-3xl overflow-hidden border border-line">
            <LiteYouTube id={EXTEND.youtube} title={EXTEND.youtubeTitle} />
          </div>
          <p className="mt-4 flex flex-wrap gap-4 font-sans text-sm">
            <a href={EXTEND.spotify} className="text-[#3e5a22] underline-offset-4 hover:underline">
              Spotify
            </a>
            <a href={EXTEND.mp3} className="text-[#3e5a22] underline-offset-4 hover:underline">
              Listen to the mp3
            </a>
            <Link href="/podcast" className="text-[#3e5a22] underline-offset-4 hover:underline">
              His podcast
            </Link>
          </p>
        </div>
      </section>

      <section className="border-t border-line bg-[#f4f7ef]">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="font-serif text-4xl font-medium md:text-5xl">Books & courses</h2>
          <div className="mt-10 grid items-start gap-10 lg:grid-cols-2">
            <article>
              <Image
                src="/images/book/free-to-be-me-mockup.jpg"
                alt="Free To Be Me, the book by Steve and Barbara Chua, standing on a wooden table"
                width={453}
                height={467}
                className="h-auto w-full max-w-md"
              />
              <div className="mt-6 flex items-end gap-5">
                <Image
                  src="/images/book/free-to-be-me-front.jpg"
                  alt="Front cover of Free To Be Me"
                  width={1770}
                  height={2775}
                  className="h-40 w-auto"
                />
                <div>
                  <Image
                    src="/images/book/free-to-be-me-audible-qr.png"
                    alt=""
                    width={480}
                    height={480}
                    className="h-28 w-28 bg-paper p-1"
                  />
                  <p className="mt-2 max-w-28 font-sans text-xs text-ink/70">Audiobook on Audible</p>
                </div>
              </div>
              <h3 className="mt-6 font-serif text-3xl font-medium">
                <span translate="no">Free To Be Me</span>
              </h3>
              <p className="mt-2 leading-relaxed text-ink/75">
                Audiobook narrated by Steve. ${audiobook.price?.toFixed(2)} · {audiobook.duration}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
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
            <article className="grid gap-6">
              <Image
                src="/images/book/identity-encounter-en.jpg"
                alt="Identity Encounter with Steve Chua"
                width={960}
                height={540}
                className="h-auto w-full"
              />
              <div className="flex items-end gap-5">
                <Image
                  src="/images/book/identity-encounter-zh-workbook.jpg"
                  alt="Identity Encounter Chinese workbook, 遇見真的你, by 蔡寬頌"
                  width={1220}
                  height={1600}
                  className="h-56 w-auto"
                />
                <div className="flex h-56 w-36 items-center justify-center border border-dashed border-ink/30 bg-paper px-3 text-center">
                  <p className="font-sans text-xs leading-relaxed text-ink/70">
                    English workbook
                    <span className="mt-2 block tracking-wide uppercase">Cover coming</span>
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-3xl font-medium">
                    <span translate="no">Identity Encounter</span>
                  </h3>
                  <p className="mt-3 leading-relaxed text-ink/75">
                    A seven-session course, coming soon and not yet for sale. The Chinese workbook is ready to view.
                    The English workbook cover is still to come.
                  </p>
                  <div className="mt-5">
                    <ButtonLink href="/resources/spiritual/identity-encounter" tone="ghost">
                      Identity Encounter
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-[#10281c] text-[#f6f1e7]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-20 md:flex-row md:items-end">
          <div>
            <h2 className="font-serif text-5xl leading-tight font-medium">{copy.home.closing.fields.heading}</h2>
            <p className="mt-4 max-w-lg text-lg text-[#f6f1e7]/75">{copy.home.closing.fields.body}</p>
          </div>
          <ContactLink tone="gold" inquiryType={COACHING}>
            {buttonLabel(copy.home.closing.fields.button)}
          </ContactLink>
        </div>
      </section>
    </>
  );
}
