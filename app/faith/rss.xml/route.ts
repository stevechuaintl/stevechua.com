import { renderRss } from "@/lib/feed";

export const revalidate = 3600;

export function GET() {
  return new Response(renderRss("stained"), {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
