import Image from "next/image";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { ButtonLink, Kicker } from "@/components/ui";
import { publicLink } from "@/lib/commerce";
import { pageMeta } from "@/lib/seo";
import { getPodcast } from "@/lib/podcast";
import { absoluteUrl, personJsonLd, site } from "@/lib/site";

export const revalidate = 86400;

export const metadata = pageMeta({
  title: "Podcast",
  description:
    "Transformational Leadership: From the Insight Out, with Steve Chua and Pete Cafarchio. Listen on Apple Podcasts, Spotify, or Buzzsprout.",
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
    name: site.podcast.currentName,
    url: absoluteUrl("/podcast"),
    description:
      feed.description ||
      "A show for leaders navigating the gap between where their organizations are and where they know they could be.",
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
      <header className="border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-12 md:py-24">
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
            <Kicker>Podcast</Kicker>
            <h1 className="mt-4 font-serif text-5xl leading-[1.05] font-medium md:text-6xl">
              {site.podcast.currentName}
            </h1>
            <p className="mt-3 font-sans text-sm text-taupe-deep">
              Formerly {site.podcast.formerName}. Hosted by Steve Chua and {site.podcast.cohost}.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-ink/80">
              {feed.description ||
                "A show for leaders navigating the gap between where their organizations are and where they know they could be. Lasting change starts with the leader."}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={site.podcast.apple}>Apple Podcasts</ButtonLink>
              <ButtonLink href={site.podcast.spotify} tone="ghost">
                Spotify
              </ButtonLink>
              <ButtonLink href={site.podcast.buzzsprout} tone="ghost">
                Buzzsprout
              </ButtonLink>
            </div>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-3xl px-5 py-16">
        <h2 className="font-serif text-4xl font-medium">Episodes</h2>
        {feed.episodes.length === 0 ? (
          <p className="mt-6 leading-relaxed text-ink/80">
            The episode list is loaded from Buzzsprout. If it is quiet for a moment, you can still
            listen on Apple Podcasts, Spotify, or Buzzsprout.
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
                {index < 8 && episode.summary && (
                  <p className="mt-3 line-clamp-4 leading-relaxed text-ink/75">{episode.summary}</p>
                )}
              </li>
            ))}
          </ol>
        )}
      </section>

      <Donation />
    </>
  );
}

function Donation() {
  const href = publicLink("NEXT_PUBLIC_STRIPE_DONATION_LINK");
  if (!href) return null;
  return (
    <section className="border-t border-line bg-cream">
      <div className="mx-auto flex max-w-3xl flex-col items-start gap-6 px-5 py-16">
        <h2 className="font-serif text-4xl font-medium">Support the show</h2>
        <p className="max-w-xl leading-relaxed text-ink/80">
          Steve and Pete produce the show because they care about the coaching. If an episode has
          helped, a gift helps cover the cost of making the next one.
        </p>
        <ButtonLink href={href}>Support the show</ButtonLink>
      </div>
    </section>
  );
}
