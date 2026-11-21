import fs from "node:fs";
import path from "node:path";
import testimonialsJson from "@/content/data/testimonials.json";

export type CopySection = {
  heading: string;
  fields: Record<string, string>;
  paragraphs: string[];
  items: string[];
  children: CopySection[];
};

const FIELD = /^([A-Za-z][A-Za-z0-9 ]{0,32}):\s+(\S.*)$/;

function isFieldLine(line: string): boolean {
  const match = line.match(FIELD);
  if (!match) return false;
  return match[1].trim().split(/\s+/).length <= 3;
}

function isInstruction(line: string): boolean {
  const trimmed = line.trim();
  if (trimmed.startsWith("(") && trimmed.endsWith(")")) return true;
  return /^(Use |Show |Episode list:|Structure:|Drive |The layout |buttons:|Replace every|Wherever |This is |Conventions:|Italic |Brett and Steve|Steve has flagged)/.test(
    trimmed,
  );
}

function leaf(heading: string, body: string): CopySection {
  const fields: Record<string, string> = {};
  const paragraphs: string[] = [];
  const items: string[] = [];
  const buffer: string[] = [];

  const flush = () => {
    if (buffer.length === 0) return;
    paragraphs.push(buffer.join(" ").replace(/\s+/g, " ").trim());
    buffer.length = 0;
  };

  for (const raw of body.split("\n")) {
    const line = raw.trim();
    if (!line) {
      flush();
      continue;
    }
    if (isInstruction(line)) continue;
    if (line.startsWith("- ")) {
      flush();
      items.push(line.slice(2).trim());
      continue;
    }
    if (isFieldLine(line)) {
      const match = line.match(FIELD);
      if (match) {
        flush();
        fields[match[1].trim()] = match[2].trim();
        continue;
      }
    }
    buffer.push(line);
  }
  flush();
  return { heading, fields, paragraphs, items, children: [] };
}

function splitHeadings(text: string, hashes: "##" | "###"): { heading: string; body: string }[] {
  const marker = new RegExp(`\\n(?=${hashes} [^#])`);
  return `\n${text.trim()}`.split(marker).flatMap((part) => {
    const trimmed = part.trim();
    const prefix = `${hashes} `;
    if (!trimmed.startsWith(prefix)) return [];
    const breakAt = trimmed.indexOf("\n");
    const heading = (breakAt === -1 ? trimmed : trimmed.slice(0, breakAt)).slice(prefix.length).trim();
    const body = breakAt === -1 ? "" : trimmed.slice(breakAt + 1);
    return [{ heading, body }];
  });
}

export function parseCopy(filename: string): CopySection[] {
  const raw = fs.readFileSync(path.join(process.cwd(), "content/copy", filename), "utf8");
  const sections = splitHeadings(raw, "##").map(({ heading, body }) => {
    const children = splitHeadings(body, "###").map((child) => leaf(child.heading, child.body));
    const breakAt = body.search(/\n### [^#]/);
    const ownBody = children.length > 0 && breakAt >= 0 ? body.slice(0, breakAt) : body;
    const section = leaf(heading, ownBody);
    section.children = children;
    return section;
  });

  const before = raw.split(/\n(?=## [^#])/)[0] ?? raw;
  const title = before.match(/^#\s+([^(\n]+)/)?.[1]?.trim() || "Page";
  const preamble = leaf(title, before.replace(/^# .+\n?/, ""));
  const hasPreamble = Object.keys(preamble.fields).length > 0 || preamble.paragraphs.length > 0;
  if (!hasPreamble) return sections;
  return [preamble, ...sections];
}

function headingKey(value: string): string {
  return value.replace(/^\d+\.\s*/, "").trim().toLowerCase();
}

export function section(sections: CopySection[], heading: string): CopySection {
  const key = headingKey(heading);
  const found = sections.find((item) => headingKey(item.heading).startsWith(key));
  if (!found) throw new Error(`Missing copy section "${heading}"`);
  return found;
}

export function field(sections: CopySection[], heading: string, key: string): string {
  const value = section(sections, heading).fields[key];
  if (!value) throw new Error(`Missing copy field ${heading}.${key}`);
  return value;
}

export function firstSentence(text: string): string {
  const plain = text.replace(/\*([^*]+)\*/g, "$1");
  const index = plain.indexOf(". ");
  return (index === -1 ? plain : plain.slice(0, index + 1)).trim();
}

export function anchorId(title: string): string {
  return title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function imagePath(value: string): string {
  return imagePaths(value)[0] ?? value;
}

export function imagePaths(value: string): string[] {
  return (value.match(/\/images\/[^\s)]+/g) ?? []).map((item) => item.replace(/[.,;:]+$/, ""));
}

export function arrowLinks(value: string): { label: string; href: string }[] {
  return value
    .split("·")
    .map((part) => {
      const href = part.match(/https?:\/\/\S+|\/[A-Za-z0-9/_\-#?=&%.]+/)?.[0] ?? "";
      const label = part.replace(href, "").replace(/→/g, "").trim();
      return { label, href };
    })
    .filter((item) => item.label && item.href);
}

export type Quote = { quote: string; attribution: string };

function contactOutcomes(raw: string): { success: string; successFallback: string } {
  const lines = [...raw.matchAll(/^success:\s+(\S.*)$/gm)].map((match) => match[1].trim());
  if (lines.length < 2) throw new Error("Contact copy needs both success lines");
  return { success: lines[0], successFallback: lines[1] };
}

function coachingQuotes(): Quote[] {
  const list = testimonialsJson.coaching_clients ?? [];
  return list
    .filter((item) => item.quote && item.attribution)
    .map((item) => ({ quote: item.quote, attribution: item.attribution }));
}

export function buttonLabel(value: string | undefined, fallback = "Contact Steve"): string {
  const cleaned = (value ?? "").replace(/\s*\(.*$/, "").trim();
  return cleaned || fallback;
}

export function titledItem(item: string): { title: string; body: string; href?: string } {
  const href = item.match(/→\s*(\/[A-Za-z0-9/_\-#?=&%.]+|https?:\/\/\S+)/)?.[1];
  const cleaned = item.replace(/→\s*\S+/g, "").trim();
  const match = cleaned.match(/^\*\*(.+?)\*\*:?\s*(.*)$/);
  return {
    title: (match?.[1] ?? cleaned).replace(/[.:]\s*$/, ""),
    body: (match?.[2] ?? "").trim(),
    href,
  };
}

export function getCopy() {
  const sitewide = parseCopy("sitewide.md");
  const home = parseCopy("home.md");
  const coaching = parseCopy("coaching.md");
  const about = parseCopy("about.md");
  const contact = parseCopy("contact.md");
  const contactRaw = fs.readFileSync(path.join(process.cwd(), "content/copy/contact.md"), "utf8");
  const outcomes = contactOutcomes(contactRaw);
  const podcast = parseCopy("podcast.md");
  const resources = parseCopy("resources.md");
  const book = parseCopy("free-to-be-me.md");
  const identity = parseCopy("identity-encounter.md");
  const faith = parseCopy("faith.md");
  const speaking = parseCopy("speaking.md");
  const media = parseCopy("media.md");

  return {
    sitewide: {
      name: field(sitewide, "Identity", "name"),
      title: field(sitewide, "Identity", "title"),
      brandLine: field(sitewide, "Identity", "brandLine"),
      tagline: field(sitewide, "Identity", "tagline"),
      cta: field(sitewide, "Primary CTA", "label"),
      metaDescription: section(sitewide, "Default meta description").paragraphs[0] ?? "",
      confidentiality: section(sitewide, "Testimonial confidentiality note").paragraphs.join(" "),
      translationNote: section(sitewide, "Language note").paragraphs.join(" "),
    },
    home: {
      hero: section(home, "Hero"),
      identity: section(home, "Identity-first leadership"),
      inquiry: section(home, "How Steve works"),
      work: section(home, "The work for you"),
      discovering: section(home, "Discovering your identity"),
      heart: section(home, "Heart culture"),
      articlesHeading: field(home, "Featured articles", "heading"),
      focusesHeading: "What this work does for you",
      books: section(home, "Books"),
      closing: section(home, "Closing CTA"),
    },
    coaching: {
      intro: section(coaching, "Intro"),
      focuses: section(coaching, "Coaching focuses").children,
      pillars: section(coaching, "Approach").children,
      insight: section(coaching, "InsightOut"),
      closing: section(coaching, "Bottom CTA"),
    },
    about: section(about, "Bio"),
    aboutPhotos: section(about, "Photos"),
    quotes: coachingQuotes(),
    contact: {
      title: field(contact, "Contact", "h1"),
      body: field(contact, "Contact", "body"),
      submit: field(contact, "Form fields", "submit"),
      success: outcomes.success,
      successFallback: outcomes.successFallback,
      closing: field(contact, "Success", "closing"),
    },
    podcast: section(podcast, "Podcast"),
    resources: {
      title: field(resources, "Resources", "h1"),
      intro: field(resources, "Resources", "intro"),
      leadership: section(resources, "Tab: Leadership"),
      spiritual: section(resources, "Tab: Spiritual"),
    },
    book: {
      page: section(book, "Free To Be Me"),
      about: section(book, "About the book"),
      note: section(book, "A note from Steve"),
      meditation: section(book, "Listening Prayer Meditation"),
    },
    identity: {
      page: section(identity, "Identity Encounter"),
      english: section(identity, "English edition"),
      chinese: section(identity, "Chinese-language"),
    },
    faith: {
      hero: section(faith, "Hero"),
      ministry: section(faith, "Ministry"),
      book: section(faith, "Free To Be Me"),
      identity: section(faith, "Identity Encounter"),
      articles: section(faith, "Articles"),
    },
    speaking: {
      eyebrow: field(speaking, "Speaking", "eyebrow"),
      title: field(speaking, "Speaking", "h1"),
      intro: field(speaking, "Speaking", "intro"),
      button: field(speaking, "Speaking", "button"),
      topics: section(speaking, "Topics"),
      formats: section(speaking, "Formats"),
      hear: section(speaking, "Hear Steve"),
      cta: section(speaking, "CTA"),
    },
    media: {
      title: field(media, "Media", "h1"),
      intro: field(media, "Media", "intro"),
      cta: section(media, "CTA"),
    },
  };
}
