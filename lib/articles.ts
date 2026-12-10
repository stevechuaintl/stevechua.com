import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { compile } from "@mdx-js/mdx";
import { z } from "zod";
import { categorySlug } from "@/lib/format";

export { categorySlug };
import { site, type Glass } from "@/lib/site";

export const PLAIN_CATEGORIES = [
  "Trust, Relationships, and Connection",
  "Communication, Listening, and Understanding",
  "Identity, Self-Awareness, and Inner Leadership",
  "Habits, Focus, Capacity, and Personal Effectiveness",
  "Vision, Strategy, Change, and Innovation",
  "Boundaries, Compassion, and Sustainable Service",
  "Purpose, Calling, Career, and Contribution",
  "Organizational Culture and Healthy Environments",
  "Delegation, Empowerment, and Team Development",
  "Conflict, Accountability, and Repair",
  "Leadership Growth, Character, and Credibility",
  "Emotional Resilience, Recovery, and Perspective",
] as const;

const ARTICLES_DIR = path.join(process.cwd(), "content/articles");

function asDateString(value: unknown): unknown {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    const year = value.getUTCFullYear();
    const month = String(value.getUTCMonth() + 1).padStart(2, "0");
    const day = String(value.getUTCDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  return value;
}

const articleSchema = z
  .object({
    title: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    publishDate: z.preprocess(asDateString, z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
    status: z.enum(["published", "scheduled", "unlisted", "draft"]),
    glass: z.enum(["plain", "stained"]),
    category: z.string().min(1),
    author: z.string().min(1),
    excerpt: z.string().min(1),
    featured: z.boolean().optional(),
    heroImage: z.string().optional(),
    tags: z.array(z.string()).optional(),
    series: z
      .object({
        name: z.string().min(1),
        part: z.number(),
      })
      .optional(),
    titleOptions: z.array(z.string()).optional(),
    pullQuotes: z.array(z.string()).optional(),
    glassNote: z.string().optional(),
    source: z.record(z.string(), z.unknown()).optional(),
    legacyUrl: z.string().optional(),
    canonical: z.string().optional(),
  })
  .superRefine((article, ctx) => {
    if (article.glass === "stained" && article.category !== "Faith") {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Stained articles must use category Faith",
        path: ["category"],
      });
    }
    if (
      article.glass === "plain" &&
      !PLAIN_CATEGORIES.includes(article.category as (typeof PLAIN_CATEGORIES)[number])
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Unknown plain category: ${article.category}`,
        path: ["category"],
      });
    }
  });

export type Article = z.infer<typeof articleSchema> & { body: string };

export type Visibility = "live" | "unlisted" | "hidden";

let cache: Article[] | null = null;
let validation: Promise<void> | null = null;

function cleanBody(body: string): string {
  return body.replace(/^.*Verified main-article word count.*$\n?/gim, "").trim();
}

function loadArticles(): Article[] {
  const files = fs.readdirSync(ARTICLES_DIR).filter((file) => file.endsWith(".mdx"));
  const articles: Article[] = [];
  const slugs = new Set<string>();

  for (const file of files) {
    const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8");
    const parsed = matter(raw);
    const result = articleSchema.safeParse(parsed.data);
    if (!result.success) {
      throw new Error(
        `Invalid frontmatter in content/articles/${file}: ${result.error.issues
          .map((issue) => `${issue.path.join(".")} ${issue.message}`)
          .join("; ")}`,
      );
    }
    const expected = file.replace(/\.mdx$/, "");
    if (result.data.slug !== expected) {
      throw new Error(`Slug ${result.data.slug} does not match filename ${file}`);
    }
    if (slugs.has(result.data.slug)) {
      throw new Error(`Duplicate slug ${result.data.slug}`);
    }
    slugs.add(result.data.slug);
    articles.push({ ...result.data, body: cleanBody(parsed.content) });
  }

  if (articles.length !== 207) {
    throw new Error(`Expected 207 articles, found ${articles.length}`);
  }

  return articles;
}

export function getAllArticles(): Article[] {
  if (!cache) cache = loadArticles();
  return cache;
}

export function assertContentValid(): Promise<void> {
  if (!validation) {
    validation = (async () => {
      const articles = getAllArticles();
      for (const article of articles) {
        try {
          await compile(article.body, { jsx: true });
        } catch (error) {
          const message = error instanceof Error ? error.message : String(error);
          throw new Error(`MDX failed to compile for ${article.slug}: ${message}`);
        }
      }
    })();
  }
  return validation;
}

export function todayInLosAngeles(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Los_Angeles",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Live when status is published or scheduled and publishDate is today or earlier in America/Los_Angeles. */
export function isLive(article: Article, now = new Date()): boolean {
  return visibility(article, now) === "live";
}

export function visibility(article: Article, now = new Date()): Visibility {
  if (article.status === "draft") return "hidden";
  if (article.publishDate > todayInLosAngeles(now)) return "hidden";
  if (article.status === "unlisted") return "unlisted";
  if (article.status === "published" || article.status === "scheduled") return "live";
  return "hidden";
}

export function isRenderable(article: Article, now = new Date()): boolean {
  const state = visibility(article, now);
  return state === "live" || state === "unlisted";
}

export function articlePath(article: Pick<Article, "glass" | "slug">): string {
  const pattern = site.glass[article.glass].articlePath;
  return pattern.replace("[slug]", article.slug);
}

export function listPath(glass: Glass): string {
  return site.glass[glass].listPath;
}

export function getArticle(slug: string): Article | undefined {
  return getAllArticles().find((article) => article.slug === slug);
}

export function liveArticles(glass?: Glass, now = new Date()): Article[] {
  return getAllArticles()
    .filter((article) => (glass ? article.glass === glass : true) && isLive(article, now))
    .sort(byDateDesc);
}

export function byDateDesc(a: Article, b: Article): number {
  return b.publishDate.localeCompare(a.publishDate) || a.title.localeCompare(b.title);
}

export function categoryPath(category: string): string {
  return `/blog/category/${categorySlug(category)}`;
}

export function categoryBySlug(slug: string): string | undefined {
  return PLAIN_CATEGORIES.find((category) => categorySlug(category) === slug);
}

export function seriesNeighbors(article: Article, now = new Date()): {
  previous: Article | null;
  next: Article | null;
} {
  if (!article.series) return { previous: null, next: null };
  const siblings = getAllArticles()
    .filter(
      (item) =>
        item.series?.name === article.series?.name && isRenderable(item, now),
    )
    .sort((a, b) => (a.series?.part || 0) - (b.series?.part || 0));
  const index = siblings.findIndex((item) => item.slug === article.slug);
  return {
    previous: index > 0 ? siblings[index - 1] : null,
    next: index >= 0 && index < siblings.length - 1 ? siblings[index + 1] : null,
  };
}
