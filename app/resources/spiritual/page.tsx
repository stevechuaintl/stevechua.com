import Link from "next/link";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { ResourceTabs } from "@/components/resource-tabs";
import { Kicker } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { products } from "@/lib/site";

export const metadata = pageMeta({
  title: "Spiritual Resources",
  description:
    "Free To Be Me, the Identity Encounter course, DVD, and workbook, and the Listening Prayer Meditation.",
  path: "/resources/spiritual",
  image: "/images/book/free-to-be-me-audiobook-cover.jpg",
});

const links: Record<string, string> = {
  "free-to-be-me-audiobook": "/resources/spiritual/free-to-be-me",
  "free-to-be-me-book": "/resources/spiritual/free-to-be-me",
  "identity-encounter-online-course": "/resources/spiritual/identity-encounter-online-course",
  "identity-encounter-dvd-set": "/resources/spiritual/identity-encounter-dvd-set",
  "identity-encounter-workbook": "/resources/spiritual/identity-encounter-workbook",
  "listening-prayer-meditation": "/resources/spiritual/free-to-be-me#meditation",
};

export default function SpiritualResourcesPage() {
  const items = products.filter((product) => product.category === "Spiritual Resources");

  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "Spiritual Resources", path: "/resources/spiritual" },
        ])}
      />
      <header className="border-b border-line bg-[#f3ebe1]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <Kicker>Resources</Kicker>
          <h1 className="mt-4 font-serif text-5xl font-medium md:text-6xl">Spiritual resources</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/80">
            The book, the audiobook, and the Identity Encounter teaching. For the heart of the work.
          </p>
          <div className="mt-8">
            <ResourceTabs active="spiritual" />
          </div>
        </div>
      </header>
      <section className="mx-auto grid max-w-6xl gap-5 px-5 py-14 md:grid-cols-2">
        {items.map((product) => (
          <article key={product.id} className="border border-line bg-cream p-6">
            <h2 className="font-serif text-3xl leading-tight font-medium">{product.title}</h2>
            {product.description && (
              <p className="mt-3 line-clamp-4 leading-relaxed text-ink/75">{product.description}</p>
            )}
            <Link
              href={links[product.id] || "/resources/spiritual"}
              className="mt-6 inline-block font-sans text-sm text-olive-deep underline-offset-4 hover:underline"
            >
              View
            </Link>
          </article>
        ))}
      </section>
    </>
  );
}
