import Link from "next/link";

const tabs = [
  { href: "/resources/leadership", label: "Leadership Resources" },
  { href: "/resources/spiritual", label: "Spiritual Resources" },
];

export function ResourceTabs({ active }: { active: "leadership" | "spiritual" }) {
  return (
    <nav aria-label="Resource sections" className="flex flex-wrap gap-2">
      {tabs.map((tab) => {
        const current = tab.href.endsWith(active);
        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={current ? "page" : undefined}
            className={`px-4 py-2 font-sans text-sm ${current ? "bg-ink text-cream" : "border border-line bg-cream text-ink hover:border-ink"}`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
