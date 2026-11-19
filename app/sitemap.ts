import type { MetadataRoute } from "next";
import { articlePath, categoryPath, liveArticles, PLAIN_CATEGORIES } from "@/lib/articles";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 3600;

const STATIC_PATHS = [
  "/",
  "/coaching",
  "/about",
  "/podcast",
  "/blog",
  "/faith",
  "/resources",
  "/resources/leadership",
  "/resources/spiritual",
  "/resources/spiritual/free-to-be-me",
  "/resources/spiritual/identity-encounter-online-course",
  "/resources/spiritual/identity-encounter-dvd-set",
  "/resources/spiritual/identity-encounter-workbook",
  "/resources/leadership/thinking-wavelength-assessment",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = STATIC_PATHS.map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : 0.7,
  }));

  const categories = PLAIN_CATEGORIES.map((category) => ({
    url: absoluteUrl(categoryPath(category)),
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }));

  const articles = liveArticles().map((article) => ({
    url: absoluteUrl(articlePath(article)),
    lastModified: article.publishDate,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...pages, ...categories, ...articles];
}
