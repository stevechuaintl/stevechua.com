import Image from "next/image";
import Link from "next/link";
import { BulbQuote } from "@/components/bulb-quote";
import { ContactLink } from "@/components/contact-provider";
import { FeaturedThemes } from "@/components/featured-themes";
import { HeroFilm } from "@/components/hero-film";
import { ScrubStage } from "@/components/home-story";
import { LiteYouTube } from "@/components/lite-youtube";
import { PuzzleIcon, type PuzzleTone } from "@/components/puzzle-icon";
import { Testimonials } from "@/components/testimonials";
import { ButtonLink } from "@/components/ui";
import { RichText } from "@/components/rich-text";
import type { Quote } from "@/lib/copy";
import type { Product } from "@/lib/site";

const COACHING = "one-on-one-coaching";

const EXTEND = {
  youtube: "q3alCt2x09c",
  title: "How Your Identity Is Either Healing Or Destroying Your Health",
  youtubeTitle: "Steve Chua: Why Fixing Your Body Without Fixing Your Identity Will Never Be Enough",
  spotify: "https://open.spotify.com/episode/6Lvwc0TD37Mfgoj3AVN3jf",
  mp3: "https://traffic.libsyn.com/secure/03add746-5496-41d9-bcc9-511a526491e9/Extend_-_Steve_Chua.mp3?dest-id=4758622",
};

const TONES: PuzzleTone[] = ["gold", "teal", "coral"];

export type HomeCard = { value: string; title?: string; body?: string; href?: string };
export type HomeTheme = {
  id: string;
  label: string;
  articles: { href: string; title: string; excerpt: string; author: string; date: string }[];
};
export type HomeFocus = { heading: string; href: string; card: string };

export type HomeModel = {
  eyebrow: string;
  h1: string;
  brandLine: string;
  heroBody: string;
  heroButton: string;
  explore?: { href: string; label: string };
  identityHeading: string;
  identityBody: string;
  cards: HomeCard[];
  workHeading: string;
  workBody: string;
  focuses: HomeFocus[];
  heart: string;
  discoveringHeading: string;
  discoveringBody: string;
  discovering: string[];
  quotes: Quote[];
  confidentiality: string;
  closingButton: string;
  themes: HomeTheme[];
  audiobook: Product;
  closingHeading: string;
  closingBody: string;
};

function Journey({ model }: { model: HomeModel }) {
  return (
    <div className="story-card story-reveal mx-auto w-full min-w-0 max-w-6xl px-6 py-10 md:px-10 md:py-14">
      <div className="flex items-center gap-3">
        <PuzzleIcon tone="gold" className="h-8 w-8" />
        <h2 className="font-serif text-4xl font-medium text-[#f6f1e7] md:text-5xl">{model.identityHeading}</h2>
      </div>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#f6f1e7]/88">
        <RichText text={model.identityBody} />
      </p>
      <h2 className="mt-14 flex items-center gap-3 font-serif text-4xl font-medium text-[#f6f1e7] md:text-5xl">
        <PuzzleIcon tone="coral" className="h-8 w-8 shrink-0" />
        How to work with Steve
      </h2>
      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {model.cards.map((card, index) => (
          <article key={card.value} className="flex flex-col border border-white/15 bg-[#f7f3ea] p-6 text-ink shadow-[8px_8px_0_rgba(198,211,106,0.45)]">
            <PuzzleIcon tone={TONES[index] ?? "gold"} className="mb-4 h-8 w-8" rotate={index * 90} />
            <h3 className="font-serif text-3xl font-medium">{card.title || card.value}</h3>
            <p className="mt-3 flex-1 leading-relaxed text-ink/75">{card.body}</p>
            <div className="mt-6 flex flex-col items-start gap-3">
              <ContactLink inquiryType={card.value} tone="ink" className="px-4 py-2">
                Contact Steve
              </ContactLink>
              {card.href ? (
                <Link href={card.href} className="font-sans text-sm text-[#3e5a22] underline-offset-4 hover:underline">
                  Speaking
                </Link>
              ) : null}
            </div>
          </article>
        ))}
      </div>
      <div className="mt-14 flex items-end justify-between gap-6">
        <h2 className="flex items-center gap-3 font-serif text-4xl font-medium text-[#f6f1e7] md:text-5xl">
          <PuzzleIcon tone="violet" className="h-8 w-8 shrink-0" />
          {model.workHeading}
        </h2>
        <Link href="/coaching" className="hidden font-sans text-sm text-[#c6d36a] underline-offset-4 hover:underline sm:inline">
          The full approach
        </Link>
      </div>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#f6f1e7]/85">{model.workBody}</p>
      <ol className="mt-8 grid gap-px bg-white/15 sm:grid-cols-2">
        {model.focuses.map((focus, index) => (
          <li key={focus.heading} className="bg-[#f7f3ea]">
            <Link href={focus.href} className="block p-6 text-ink hover:bg-[#f4f7ef] md:p-8">
              <p className="font-sans text-xs text-[#6e8b3d]">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 font-serif text-3xl font-medium">{focus.heading}</h3>
              <p className="mt-2 leading-relaxed text-ink/75">{focus.card}</p>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Aha({ model }: { model: HomeModel }) {
  return (
    <div className="mx-auto max-w-3xl">
      <BulbQuote light>
        <RichText text={model.heart} />
      </BulbQuote>
    </div>
  );
}

function Transform({ model }: { model: HomeModel }) {
  return (
    <div className="story-card story-reveal mx-auto w-full min-w-0 max-w-6xl px-6 py-10 md:px-10 md:py-14">
      <div className="flex items-center gap-3">
        <PuzzleIcon tone="sky" className="h-8 w-8" />
        <h2 className="font-serif text-4xl font-medium text-[#f6f1e7] md:text-5xl">{model.discoveringHeading}</h2>
      </div>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#f6f1e7]/85">{model.discoveringBody}</p>
      <ol className="mt-8 grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2">
        {model.discovering.map((item, index) => (
          <li key={item.slice(0, 24)} className="min-w-0 border-t-2 border-[#c6d36a] pt-4">
            <p className="font-sans text-xs text-[#c6d36a]">{String(index + 1).padStart(2, "0")}</p>
            <p className="mt-2 break-words font-serif text-2xl leading-snug text-[#f6f1e7]">{item}</p>
          </li>
        ))}
      </ol>
      <div className="mt-12">
        <Testimonials quotes={model.quotes} note={model.confidentiality} button={model.closingButton} inquiryType={COACHING} />
      </div>
      <div className="mt-12 flex items-end justify-between gap-6">
        <h2 className="flex items-center gap-3 font-serif text-4xl font-medium text-[#f6f1e7]">
          <PuzzleIcon tone="gold" className="h-8 w-8 shrink-0" />
          From the essays
        </h2>
        <Link href="/blog" className="font-sans text-sm text-[#c6d36a] underline-offset-4 hover:underline">
          View all articles
        </Link>
      </div>
      <div className="mt-8">
        <FeaturedThemes groups={model.themes} />
      </div>
      <div className="mt-14">
        <p className="font-sans text-xs font-medium tracking-[0.2em] text-[#c6d36a] uppercase">Extend podcast · Episode 163</p>
        <h2 className="mt-3 max-w-3xl font-serif text-4xl font-medium text-[#f6f1e7] md:text-5xl">{EXTEND.title}</h2>
        <p className="mt-3 text-[#f6f1e7]/70">Dr. Darshan Shah · May 12, 2026 · 55:43</p>
        <div className="mt-8 max-w-3xl overflow-hidden border border-white/15">
          <LiteYouTube id={EXTEND.youtube} title={EXTEND.youtubeTitle} />
        </div>
        <p className="mt-4 flex flex-wrap gap-4 font-sans text-sm">
          <a href={EXTEND.spotify} className="text-[#c6d36a] underline-offset-4 hover:underline">
            Spotify
          </a>
          <a href={EXTEND.mp3} className="text-[#c6d36a] underline-offset-4 hover:underline">
            Listen to the mp3
          </a>
          <Link href="/podcast" className="text-[#c6d36a] underline-offset-4 hover:underline">
            His podcast
          </Link>
        </p>
      </div>
    </div>
  );
}

function Close({ model }: { model: HomeModel }) {
  const audiobook = model.audiobook;
  return (
    <div className="story-card is-light story-reveal mx-auto w-full min-w-0 max-w-6xl px-6 py-10 text-ink md:px-10 md:py-14">
      <p className="font-sans text-xs font-medium tracking-[0.2em] text-[#8a5a12] uppercase">The light holds</p>
      <h2 className="mt-3 font-serif text-5xl leading-tight font-medium">{model.closingHeading}</h2>
      <p className="mt-4 max-w-xl text-lg text-ink/75">{model.closingBody}</p>
      <div className="mt-8">
        <ContactLink tone="gold" inquiryType={COACHING}>
          {model.closingButton}
        </ContactLink>
      </div>
      <h2 className="mt-16 flex items-center gap-3 font-serif text-4xl font-medium md:text-5xl">
        <PuzzleIcon tone="teal" className="h-8 w-8 shrink-0" />
        Books & courses
      </h2>
      <p className="mt-3 max-w-2xl text-ink/75">A year-end way in: the audiobook, narrated by Steve, or the course when it opens.</p>
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-2">
        <article>
          <Image
            src="/images/book/free-to-be-me-mockup.jpg"
            alt="Free To Be Me, the book by Steve and Barbara Chua, standing on a wooden table"
            width={453}
            height={467}
            className="h-auto w-full max-w-md"
          />
          <div className="mt-6 flex min-w-0 flex-wrap items-end gap-5">
            <Image src="/images/book/free-to-be-me-front.jpg" alt="Front cover of Free To Be Me" width={1770} height={2775} className="h-40 w-auto" />
            <div>
              <Image src="/images/book/free-to-be-me-audible-qr.png" alt="" width={480} height={480} className="h-28 w-28 bg-paper p-1" />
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
          <Image src="/images/book/identity-encounter-en.jpg" alt="Identity Encounter with Steve Chua" width={960} height={540} className="h-auto w-full" />
          <div className="flex min-w-0 flex-wrap items-end gap-5">
            <Image
              src="/images/book/identity-encounter-zh-workbook.jpg"
              alt="Identity Encounter Chinese workbook, 遇見真的你, by 蔡寬頌"
              width={1220}
              height={1600}
              className="h-56 w-auto"
            />
            <div className="flex h-56 w-36 shrink-0 items-center justify-center border border-dashed border-ink/30 bg-paper px-3 text-center">
              <p className="font-sans text-xs leading-relaxed text-ink/70">
                English workbook
                <span className="mt-2 block tracking-wide uppercase">Cover coming</span>
              </p>
            </div>
            <div className="min-w-0 max-w-full flex-1 basis-full sm:basis-64">
              <h3 className="font-serif text-3xl font-medium">
                <span translate="no">Identity Encounter</span>
              </h3>
              <p className="mt-3 leading-relaxed text-ink/75">
                A seven-session course, coming soon and not yet for sale. The Chinese workbook is ready to view. The English
                workbook cover is still to come.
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
  );
}

export function HomePlain({ model }: { model: HomeModel }) {
  return (
    <div className="story-plain">
      <HeroFilm model={model} />
      <div className="plain-gradient">
        <section className="mx-auto max-w-6xl px-5 py-16">
          <Journey model={model} />
        </section>
        <section className="mx-auto max-w-6xl px-5 py-8">
          <Aha model={model} />
        </section>
        <section className="mx-auto max-w-6xl px-5 py-8">
          <Transform model={model} />
        </section>
        <section className="mx-auto max-w-6xl px-5 pt-8 pb-20">
          <Close model={model} />
        </section>
      </div>
    </div>
  );
}

export function HomeScrub({ model }: { model: HomeModel }) {
  return (
    <div className="story-scrub">
      <HeroFilm model={model} />
      <ScrubStage>
        <section className="story-panel" data-from="40" data-to="95" style={{ minHeight: "230vh" }}>
          <Journey model={model} />
        </section>
        <section className="story-panel" data-from="95" data-to="110" style={{ minHeight: "100vh" }}>
          <Aha model={model} />
        </section>
        <section className="story-panel" data-from="110" data-to="160" style={{ minHeight: "220vh" }}>
          <Transform model={model} />
        </section>
        <section className="story-panel" data-from="160" data-to="193" style={{ minHeight: "160vh" }}>
          <Close model={model} />
        </section>
      </ScrubStage>
    </div>
  );
}
