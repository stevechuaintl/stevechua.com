import Link from "next/link";
import { ContactLink } from "@/components/contact-provider";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { LiteYouTube } from "@/components/lite-youtube";
import { Portrait } from "@/components/portrait";
import { buttonLabel, getCopy } from "@/lib/copy";
import { getPodcast } from "@/lib/podcast";
import { pageMeta } from "@/lib/seo";
import { headshot, productById } from "@/lib/site";
import media from "@/content/data/media.json";

export const revalidate = 3600;

const copy = getCopy();
const SPEAKING = "speaking";

export const metadata = pageMeta({
  title: "Media",
  description: copy.media.intro,
  path: "/media",
  image: headshot.src,
});

export default async function MediaPage() {
  const podcast = await getPodcast();
  const latest = podcast.episodes.slice(0, 3);
  const audiobook = productById(media.audiobook.productId);
  const book = productById(media.book.productId);
  const couple = headshot.coupleMedia;

  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Media", path: "/media" },
        ])}
      />
      <header className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <h1 className="font-serif text-5xl font-medium md:text-7xl">{copy.media.title}</h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink/80">{copy.media.intro}</p>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-12">
        <div className="md:col-span-7">
          <h2 className="font-serif text-4xl font-medium">
            <span translate="no">{media.podcast.title}</span>
          </h2>
          <p className="mt-3 text-ink/70">
            With {media.podcast.hosts.join(" and ")}. Formerly <span translate="no">{media.podcast.formerly}</span>.
            {podcast.episodes.length > 0 ? ` ${podcast.episodes.length} episodes.` : ""}
          </p>
          <ul className="mt-8 space-y-4">
            {latest.map((episode) => (
              <li key={episode.link} className="border-t border-line pt-4">
                <a href={episode.link} className="font-serif text-2xl hover:text-olive-deep">
                  {episode.title}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex flex-wrap gap-4 text-sm">
            <Link href="/podcast" className="text-olive-deep underline-offset-4 hover:underline">
              Podcast
            </Link>
            <a href="https://podcasts.apple.com/us/podcast/transform-your-life-with-steve-and-pete/id1608590784" className="text-olive-deep underline-offset-4 hover:underline">
              Apple Podcasts
            </a>
            <a href="https://open.spotify.com/show/5xcTsgpIpPq2v5CWVS0d9v" className="text-olive-deep underline-offset-4 hover:underline">
              Spotify
            </a>
            <a href="https://transformyourlifewithsteveandpete.buzzsprout.com" className="text-olive-deep underline-offset-4 hover:underline">
              Buzzsprout
            </a>
          </p>
        </div>
        <div className="md:col-span-5">
          <Portrait image={headshot.square} sizes="240px" className="w-48" position="50% 50%" />
          <p className="mt-4 max-w-xs text-sm text-ink/70">For event and media use, contact Steve.</p>
          <div className="mt-4">
            <ContactLink inquiryType={SPEAKING}>{buttonLabel(copy.media.cta.fields.button)}</ContactLink>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2">
          <Portrait image={couple} sizes="(min-width: 768px) 420px, 100vw" className="aspect-[4/5] w-full max-w-md" position="50% 20%" />
          <div className="space-y-10">
            <article>
              <h2 className="font-serif text-3xl font-medium">
                <span translate="no">Free To Be Me</span>
              </h2>
              <p className="mt-3 leading-relaxed text-ink/75">
                Audiobook by Steve Chua and Barbara Chua, narrated by Steve
                {audiobook.duration ? ` (${audiobook.duration})` : ""}. $9.99. On Audible November 29, 2026.
              </p>
              <p className="mt-4">
                <Link href={media.audiobook.page} className="text-olive-deep underline-offset-4 hover:underline">
                  Audiobook
                </Link>
              </p>
            </article>
            <article>
              <h2 className="font-serif text-3xl font-medium">Book</h2>
              <p className="mt-3 leading-relaxed text-ink/75">
                <span translate="no">Free To Be Me</span> (2023), on Kindle and in paperback on Amazon, and as an ebook on Lulu.
              </p>
              <p className="mt-4 flex flex-wrap gap-4 text-sm">
                {book.url ? (
                  <a href={book.url} className="text-olive-deep underline-offset-4 hover:underline">
                    Amazon
                  </a>
                ) : null}
                {book.luluEbook ? (
                  <a href={book.luluEbook} className="text-olive-deep underline-offset-4 hover:underline">
                    Lulu
                  </a>
                ) : null}
                <Link href={media.book.page} className="text-olive-deep underline-offset-4 hover:underline">
                  About the book
                </Link>
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-serif text-4xl font-medium">Video</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {media.video.map((item) => (
            <article key={item.title}>
              {"youtubeId" in item && item.youtubeId ? <LiteYouTube id={item.youtubeId} title={item.title} /> : null}
              <h3 className="mt-4 font-serif text-2xl font-medium">{item.title}</h3>
              <p className="mt-2">
                {item.href.startsWith("/") ? (
                  <Link href={item.href} className="text-olive-deep underline-offset-4 hover:underline">
                    Watch
                  </Link>
                ) : (
                  <a href={item.href} className="text-olive-deep underline-offset-4 hover:underline">
                    YouTube
                  </a>
                )}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-serif text-4xl font-medium">Elsewhere</h2>
          <ul className="mt-6 space-y-3">
            {media.elsewhere.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-lg text-olive-deep underline-offset-4 hover:underline">
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {media.press.length > 0 ? (
        <section className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <h2 className="font-serif text-4xl font-medium">Press & interviews</h2>
            <ul className="mt-6 space-y-3">
              {media.press.map((item) => (
                <li key={JSON.stringify(item)}>{JSON.stringify(item)}</li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="border-t border-line bg-ink text-cream">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-5 py-16">
          <h2 className="font-serif text-4xl font-medium">Contact Steve</h2>
          <ContactLink tone="gold" inquiryType={SPEAKING}>
            {buttonLabel(copy.media.cta.fields.button)}
          </ContactLink>
        </div>
      </section>
    </>
  );
}
