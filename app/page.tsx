import { HomePlain, HomeScrub, type HomeModel } from "@/components/home-beats";
import { articlePath, liveArticles } from "@/lib/articles";
import { anchorId, arrowLinks, buttonLabel, firstSentence, getCopy, titledItem } from "@/lib/copy";
import { formatDate } from "@/lib/format";
import { pageMeta } from "@/lib/seo";
import { headshot, productById } from "@/lib/site";

export const revalidate = 3600;

const copy = getCopy();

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

export default function HomePage() {
  const plain = liveArticles("plain");
  const explore = arrowLinks(copy.home.hero.fields["secondary link"] || "Explore coaching → /coaching")[0];
  const audiobook = productById("free-to-be-me-audiobook");
  const cards = copy.home.inquiry.items.map((item, index) => ({
    ...(WAYS[index] ?? { value: "one-on-one-coaching" }),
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

  const model: HomeModel = {
    eyebrow: copy.home.hero.fields.eyebrow || "",
    h1: copy.home.hero.fields.h1 || "",
    brandLine: copy.sitewide.brandLine,
    heroBody: copy.home.hero.fields.body || "",
    heroButton: buttonLabel(copy.home.hero.fields.button),
    explore: explore ? { href: explore.href, label: explore.label } : undefined,
    identityHeading: copy.home.identity.fields.heading || "",
    identityBody: copy.home.identity.fields.body || "",
    cards,
    workHeading: copy.home.work.fields.heading || "",
    workBody: copy.home.work.fields.body || "",
    focuses: copy.coaching.focuses.map((focus) => ({
      heading: focus.heading,
      href: `/coaching#${anchorId(focus.heading)}`,
      card: focus.fields.card || firstSentence(focus.paragraphs[0] || ""),
    })),
    heart: copy.home.heart.fields.body || "",
    discoveringHeading: copy.home.discovering.fields.heading || "",
    discoveringBody: copy.home.discovering.fields.body || "",
    discovering: copy.home.discovering.items,
    quotes: copy.quotes,
    confidentiality: copy.sitewide.confidentiality,
    closingButton: buttonLabel(copy.home.closing.fields.button),
    themes,
    audiobook,
    closingHeading: copy.home.closing.fields.heading || "",
    closingBody: copy.home.closing.fields.body || "",
  };

  return (
    <>
      <HomePlain model={model} />
      <HomeScrub model={model} />
    </>
  );
}
