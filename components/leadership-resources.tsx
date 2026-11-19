import Link from "next/link";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { ResourceTabs } from "@/components/resource-tabs";
import { Kicker } from "@/components/ui";

const items = [
  {
    href: "/resources/leadership/thinking-wavelength-assessment",
    title: "The Thinking Wavelength Assessment",
    copy: "A free, self-scored look at risk, change, variables, sequencing, and ambiguity.",
  },
  {
    href: "/podcast",
    title: "Transformational Leadership: From the Insight Out",
    copy: "The podcast with Steve Chua and Pete Cafarchio.",
  },
  {
    href: "https://www.youtube.com/@SteveChuaInternational",
    title: "Steve Chua International on YouTube",
    copy: "Talks and conversations from the coaching and teaching work.",
  },
];

export function LeadershipResources({ canonicalPath }: { canonicalPath: string }) {
  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Resources", path: canonicalPath },
        ])}
      />
      <header className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <Kicker>Resources</Kicker>
          <h1 className="mt-4 font-serif text-5xl font-medium md:text-6xl">A library for leaders.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/80">
            Practical tools for the coaching work. Spiritual resources, including Free To Be Me, live
            on their own shelf.
          </p>
          <div className="mt-8">
            <ResourceTabs active="leadership" />
          </div>
        </div>
      </header>
      <section className="mx-auto grid max-w-6xl gap-5 px-5 py-14 md:grid-cols-3">
        {items.map((item) => (
          <article key={item.href} className="flex flex-col border border-line bg-cream p-6">
            <h2 className="font-serif text-3xl leading-tight font-medium">{item.title}</h2>
            <p className="mt-3 flex-1 leading-relaxed text-ink/75">{item.copy}</p>
            {item.href.startsWith("http") ? (
              <a
                href={item.href}
                className="mt-6 font-sans text-sm text-olive-deep underline-offset-4 hover:underline"
              >
                Open
              </a>
            ) : (
              <Link
                href={item.href}
                className="mt-6 font-sans text-sm text-olive-deep underline-offset-4 hover:underline"
              >
                Open
              </Link>
            )}
          </article>
        ))}
      </section>
    </>
  );
}
