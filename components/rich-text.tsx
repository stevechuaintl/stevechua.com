import Link from "next/link";
import { articlePath, isLive, liveArticles } from "@/lib/articles";

function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function liveByTitle(): Map<string, string> {
  const map = new Map<string, string>();
  for (const article of liveArticles()) {
    if (isLive(article)) map.set(normalize(article.title), articlePath(article));
  }
  return map;
}

type Piece = { type: "text" | "em" | "strong" | "link"; value: string; href?: string };

function tokenize(text: string, titles: Map<string, string>): Piece[] {
  const pieces: Piece[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  let cursor = 0;
  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > cursor) pieces.push({ type: "text", value: text.slice(cursor, index) });
    if (match[1] && match[2]) {
      pieces.push({ type: "link", value: match[1], href: match[2] });
    } else if (match[3]) {
      pieces.push({ type: "strong", value: match[3] });
    } else if (match[4]) {
      const href = titles.get(normalize(match[4]));
      pieces.push(href ? { type: "link", value: match[4], href } : { type: "em", value: match[4] });
    }
    cursor = index + match[0].length;
  }
  if (cursor < text.length) pieces.push({ type: "text", value: text.slice(cursor) });
  return pieces;
}

export function RichText({ text, className }: { text: string; className?: string }) {
  const titles = liveByTitle();
  return (
    <span className={className}>
      {tokenize(text, titles).map((piece, index) => {
        if (piece.type === "link" && piece.href) {
          const className = "text-olive-deep underline decoration-gold/70 underline-offset-4";
          if (piece.href.startsWith("/")) {
            return (
              <Link key={index} href={piece.href} className={className}>
                {piece.value}
              </Link>
            );
          }
          return (
            <a key={index} href={piece.href} className={className}>
              {piece.value}
            </a>
          );
        }
        if (piece.type === "em") return <em key={index}>{piece.value}</em>;
        if (piece.type === "strong") return <strong key={index}>{piece.value}</strong>;
        return <span key={index}>{piece.value}</span>;
      })}
    </span>
  );
}
