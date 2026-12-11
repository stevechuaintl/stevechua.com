"use client";

import Link from "next/link";
import { useState } from "react";

export type ThemeGroup = {
  id: string;
  label: string;
  articles: {
    href: string;
    title: string;
    excerpt: string;
    author: string;
    date: string;
  }[];
};

export function FeaturedThemes({ groups }: { groups: ThemeGroup[] }) {
  const [active, setActive] = useState(groups.find((group) => group.id === "identity")?.id ?? groups[0]?.id ?? "");
  const current = groups.find((group) => group.id === active) ?? groups[0];
  if (!current) return null;

  return (
    <div className="min-w-0 max-w-full">
      <div className="flex w-full min-w-0 max-w-full gap-2 overflow-x-auto overscroll-x-contain pb-2" role="tablist" aria-label="Essay themes">
        {groups.map((group) => {
          const selected = group.id === current.id;
          return (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(group.id)}
              className={`shrink-0 rounded-full px-4 py-2 font-sans text-sm ${
                selected ? "bg-[#143028] text-[#f6f1e7]" : "border border-line bg-paper text-ink hover:border-[#143028]"
              }`}
            >
              {group.label}
            </button>
          );
        })}
      </div>
      <div className="mt-8 grid min-w-0 grid-cols-1 gap-5 md:grid-cols-3" role="tabpanel">
        {current.articles.map((article) => (
          <article key={article.href} className="flex h-full min-w-0 flex-col border border-line bg-paper p-6">
            <h3 className="break-words font-serif text-2xl leading-tight font-medium">
              <Link href={article.href} className="hover:text-[#3e5a22]">
                {article.title}
              </Link>
            </h3>
            <p className="mt-3 line-clamp-4 flex-1 leading-relaxed text-ink/75">{article.excerpt}</p>
            <p className="mt-6 font-sans text-xs tracking-wide text-taupe-deep">
              <span translate="no">{article.author}</span> · {article.date}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
