import Image from "next/image";
import { ContactLink } from "@/components/contact-provider";
import { JigsawBanner } from "@/components/jigsaw";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { RichText } from "@/components/rich-text";
import { ButtonLink, Kicker } from "@/components/ui";
import { getCopy } from "@/lib/copy";
import { pageMeta } from "@/lib/seo";
import { getPodcast } from "@/lib/podcast";
import { absoluteUrl, personJsonLd, site } from "@/lib/site";

export const revalidate = 86400;

const copy = getCopy();

export const metadata = pageMeta({
  title: "Podcast",
  description: copy.podcast.fields.body || "",
  path: "/podcast",
  image: "/images/net/REBRANDupdated.jpg",
});

function formatEpisodeDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "America/Los_Angeles",
  });
}

export default async function PodcastPage() {
  const feed = await getPodcast();
  const series = {
    "@context": "https://schema.org",
    "@type": "PodcastSeries",
    name: copy.podcast.fields.h1 || site.podcast.currentName,
    url: absoluteUrl("/podcast"),
    description: copy.podcast.fields.body,
    author: [{ "@id": personJsonLd["@id"] }, { "@type": "Person", name: site.podcast.cohost }],
    webFeed: site.podcast.rss,
    image: absoluteUrl("/images/net/REBRANDupdated.jpg"),
  };

  return (
    <>
      <JsonLd data={series} />
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Podcast", path: "/podcast" },
        ])}
      />
      <JigsawBanner>
        <Kicker>
          <RichText text={copy.podcast.fields.eyebrow || ""} />
        </Kicker>
        <h1 className="mt-4 font-serif text-4xl leading-[1.05] font-medium md:text-6xl">{copy.podcast.fields.h1}</h1>
      </JigsawBanner>
      <header className="border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <Image
              src="/images/net/REBRANDupdated.jpg"
              alt="Cover art for Transformational Leadership: From the Insight Out"
              width={1400}
              height={1400}
              priority
              className="h-auto w-full"
            />
          </div>
          <div className="md:col-span-7">
            <p className="text-lg leading-relaxed text-ink/80">
              <RichText text={copy.podcast.fields.body || ""} />
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={site.podcast.apple}>Listen on Apple Podcasts</ButtonLink>
              <ButtonLink href={site.podcast.spotify} tone="ghost">
                Listen on Spotify
              </ButtonLink>
              <ButtonLink href={site.podcast.buzzsprout} tone="ghost">
                Listen on Buzzsprout
              </ButtonLink>
              <ContactLink tone="ink">{copy.sitewide.cta}</ContactLink>
            </div>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-3xl px-5 py-16">
        <h2 className="font-serif text-4xl font-medium">Episodes</h2>
        {feed.episodes.length === 0 ? (
          <p className="mt-6 leading-relaxed text-ink/80">
            The episode list is loaded from Buzzsprout. You can also listen on Apple Podcasts, Spotify, or Buzzsprout.
          </p>
        ) : (
          <ol className="mt-8 divide-y divide-line">
            {feed.episodes.map((episode, index) => (
              <li key={episode.link} className="py-6">
                <p className="font-sans text-xs tracking-[0.14em] text-taupe-deep uppercase">
                  {formatEpisodeDate(episode.date)}
                  {episode.duration ? ` · ${episode.duration}` : ""}
                </p>
                <h3 className="mt-2 font-serif text-3xl leading-tight font-medium">
                  <a href={episode.link} className="hover:text-olive-deep">
                    {episode.title}
                  </a>
                </h3>
                {index < 8 && episode.summary ? (
                  <p className="mt-3 line-clamp-4 leading-relaxed text-ink/75">{episode.summary}</p>
                ) : null}
              </li>
            ))}
          </ol>
        )}
      </section>
    </>
  );
}
