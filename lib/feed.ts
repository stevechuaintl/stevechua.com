import { articlePath, liveArticles, type Article } from "@/lib/articles";
import { xmlEscape } from "@/lib/format";
import { absoluteUrl, site, type Glass } from "@/lib/site";

export function renderRss(glass: Glass): string {
  const section = site.glass[glass];
  const title =
    glass === "plain"
      ? "Steve Chua — Leadership"
      : "Steve Chua — Faith & Ministry";
  const description =
    glass === "plain"
      ? "Leadership essays from Steve Chua on trust, culture, identity, and the inner work of leading."
      : "Faith and ministry writing from Steve Chua.";
  const page = absoluteUrl(section.listPath);
  const self = absoluteUrl(section.rss);
  const items = liveArticles(glass)
    .map((article) => itemXml(article))
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xmlEscape(title)}</title>
    <link>${xmlEscape(page)}</link>
    <description>${xmlEscape(description)}</description>
    <language>en-us</language>
    <atom:link href="${xmlEscape(self)}" rel="self" type="application/rss+xml"/>
    ${items}
  </channel>
</rss>`;
}

function itemXml(article: Article): string {
  const url = absoluteUrl(articlePath(article));
  const pubDate = new Date(`${article.publishDate}T12:00:00Z`).toUTCString();
  return `    <item>
      <title>${xmlEscape(article.title)}</title>
      <link>${xmlEscape(url)}</link>
      <guid isPermaLink="true">${xmlEscape(url)}</guid>
      <pubDate>${xmlEscape(pubDate)}</pubDate>
      <description>${xmlEscape(article.excerpt)}</description>
    </item>`;
}
