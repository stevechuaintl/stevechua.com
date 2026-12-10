import { XMLParser } from "fast-xml-parser";
import { site } from "@/lib/site";
import { stripHtml } from "@/lib/format";

export type Episode = {
  title: string;
  link: string;
  date: string;
  summary: string;
  duration: string;
};

export type PodcastFeed = {
  episodes: Episode[];
  description: string;
  image: string | null;
};

function asText(value: unknown): string {
  if (typeof value === "string") return value;
  if (typeof value === "number") return String(value);
  if (Array.isArray(value)) return value.map(asText).filter(Boolean).join(" ");
  if (value && typeof value === "object") {
    if ("text" in value) return asText((value as { text: unknown }).text);
    if ("#text" in value) return asText((value as { "#text": unknown })["#text"]);
  }
  return "";
}

function episodeLink(item: Record<string, unknown>): string {
  const direct = asText(item.link);
  if (direct.startsWith("http")) return direct;
  const enclosure = item.enclosure as { url?: string } | undefined;
  const match = enclosure?.url?.match(/episodes\/(\d+)/);
  if (!match) return "";
  return `${site.podcast.buzzsprout.replace(/\/$/, "")}/${match[1]}`;
}

function parseFeed(xml: string): PodcastFeed {
  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: "",
    textNodeName: "text",
    cdataPropName: "text",
  });
  const doc = parser.parse(xml) as {
    rss?: {
      channel?: Record<string, unknown> & { item?: Record<string, unknown> | Record<string, unknown>[] };
    };
  };
  const channel = doc.rss?.channel;
  if (!channel) return { episodes: [], description: "", image: null };

  const rawItems = channel.item;
  const items = Array.isArray(rawItems) ? rawItems : rawItems ? [rawItems] : [];
  const imageNode = channel["itunes:image"] as { href?: string } | undefined;

  const episodes = items
    .map((item) => {
      const summary = stripHtml(asText(item["itunes:summary"]) || asText(item.description));
      return {
        title: asText(item.title),
        link: episodeLink(item),
        date: asText(item.pubDate),
        summary,
        duration: asText(item["itunes:duration"]),
      };
    })
    .filter((episode) => episode.title && episode.link);

  return {
    episodes,
    description: stripHtml(asText(channel.description)),
    image: imageNode?.href || null,
  };
}

export async function getPodcast(): Promise<PodcastFeed> {
  try {
    const response = await fetch(site.podcast.rss, {
      next: { revalidate: 86400 },
      headers: { "User-Agent": "stevechua.net/podcast" },
    });
    if (!response.ok) throw new Error(`Podcast feed ${response.status}`);
    return parseFeed(await response.text());
  } catch (error) {
    console.error("Podcast feed unavailable", error);
    return { episodes: [], description: "", image: null };
  }
}
