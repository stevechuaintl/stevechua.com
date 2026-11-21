"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export type BlogCard = {
  href: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  image?: string;
};

const SHORT: Record<string, string> = {
  "Boundaries, Compassion, and Sustainable Service": "Boundaries",
  "Communication, Listening, and Understanding": "Communication",
  "Conflict, Accountability, and Repair": "Conflict",
  "Delegation, Empowerment, and Team Development": "Delegation",
  "Emotional Resilience, Recovery, and Perspective": "Resilience",
  "Habits, Focus, Capacity, and Personal Effectiveness": "Habits",
  "Identity, Self-Awareness, and Inner Leadership": "Identity",
  "Leadership Growth, Character, and Credibility": "Leadership",
  "Organizational Culture and Healthy Environments": "Culture",
  "Purpose, Calling, Career, and Contribution": "Purpose",
  "Trust, Relationships, and Connection": "Trust",
  "Vision, Strategy, Change, and Innovation": "Vision",
};

export function BlogFilter({
  articles,
  categories,
}: {
  articles: BlogCard[];
  categories: { label: string; href: string }[];
}) {
  const [active, setActive] = useState("All");
  const shown = useMemo(
    () => (active === "All" ? articles : articles.filter((article) => article.category === active)),
    [active, articles],
  );
  const current = categories.find((category) => category.label === active);

  return (
    <>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter essays">
        <Tab label="All" selected={active === "All"} onSelect={() => setActive("All")} />
        {categories.map((category) => (
          <Tab
            key={category.label}
            label={SHORT[category.label] || category.label}
            selected={active === category.label}
            onSelect={() => setActive(category.label)}
          />
        ))}
      </div>
      {current ? (
        <p className="mt-4 font-sans text-sm text-ink/70">
          Showing {current.label}.{" "}
          <Link href={current.href} className="text-olive-deep underline-offset-4 hover:underline">
            Open the category page
          </Link>
        </p>
      ) : (
        <p className="mt-4 font-sans text-sm text-ink/70">
          Filter here, or open a category page from a tab after you choose one.
        </p>
      )}
      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((article) => (
          <article key={article.href} className="flex h-full flex-col border border-line bg-cream">
            {article.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={article.image} alt="" className="aspect-[16/10] w-full object-cover" />
            ) : null}
            <div className="flex flex-1 flex-col p-6">
              <p className="font-sans text-[11px] font-medium tracking-[0.16em] text-olive uppercase">
                {SHORT[article.category] || article.category}
              </p>
              <h2 className="mt-3 font-serif text-[1.85rem] leading-tight font-medium">
                <Link href={article.href} className="hover:text-olive-deep">
                  {article.title}
                </Link>
              </h2>
              <p className="mt-3 line-clamp-4 flex-1 leading-relaxed text-ink/80">{article.excerpt}</p>
              <p className="mt-6 font-sans text-xs tracking-wide text-taupe-deep">
                <span translate="no">{article.author}</span> · {article.date}
              </p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

function Tab({ label, selected, onSelect }: { label: string; selected: boolean; onSelect: () => void }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      onClick={onSelect}
      className={`px-3 py-2 font-sans text-xs tracking-wide ${
        selected ? "bg-ink text-cream" : "border border-line bg-cream text-ink hover:border-olive"
      }`}
    >
      {label}
    </button>
  );
}
