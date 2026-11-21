import Link from "next/link";
import { JigsawBanner } from "@/components/jigsaw";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { ResourceTabs } from "@/components/resource-tabs";
import { RichText } from "@/components/rich-text";
import { Kicker } from "@/components/ui";
import { getCopy } from "@/lib/copy";

function hrefFrom(right: string): string {
  const trimmed = right.trim();
  const explicit = trimmed.match(/^(https?:\/\/\S+|\/\S+)/);
  if (explicit) return explicit[1].replace(/[.,)]$/, "");
  if (trimmed.includes("identity-encounter")) return "/resources/spiritual/identity-encounter";
  if (/meditation|youtube/i.test(trimmed)) return "/resources/spiritual/free-to-be-me#meditation";
  if (/same page|free to be me/i.test(trimmed)) return "/resources/spiritual/free-to-be-me";
  return "";
}

function cards(items: string[]) {
  return items.flatMap((item) => {
    const [left, right] = item.split("→");
    const href = hrefFrom(right || "");
    if (!href) return [];
    const text = (left || item).replace(/\*\*/g, "").trim().replace(/\.$/, "");
    const colon = text.indexOf(":");
    return [
      {
        href,
        title: (colon === -1 ? text : text.slice(0, colon)).replace(/\*/g, "").trim(),
        copy: colon === -1 ? "" : text.slice(colon + 1).trim(),
      },
    ];
  });
}

export function ResourceIndex({
  active,
  path,
}: {
  active: "leadership" | "spiritual";
  path: string;
}) {
  const copy = getCopy();
  const section = active === "leadership" ? copy.resources.leadership : copy.resources.spiritual;
  const items = cards(section.items);
  const crumbs =
    path === "/resources"
      ? [
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
        ]
      : [
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: section.heading.replace(/^Tab:\s*/, "").replace(/ \(.*/, ""), path },
        ];

  return (
    <>
      <JsonLd data={breadcrumb(crumbs)} />
      <JigsawBanner>
        <Kicker>Resources</Kicker>
        <h1 className="mt-4 font-serif text-4xl font-medium md:text-6xl">
          {path === "/resources" ? copy.resources.title : section.heading.replace(/^Tab:\s*/, "").replace(/ \(.*/, "")}
        </h1>
      </JigsawBanner>
      <div className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-8">
          <p className="max-w-2xl text-lg leading-relaxed text-ink/80">{copy.resources.intro}</p>
          <div className="mt-6">
            <ResourceTabs active={active} />
          </div>
        </div>
      </div>
      <section className="mx-auto grid max-w-6xl gap-5 px-5 py-14 md:grid-cols-2">
        {items.map((item) => {
          const external = item.href.startsWith("http");
          const className = "mt-6 inline-block font-sans text-sm text-olive-deep underline-offset-4 hover:underline";
          return (
            <article key={item.href + item.title} className="flex flex-col border border-line bg-cream p-6">
              <h2 className="font-serif text-3xl leading-tight font-medium">{item.title}</h2>
              {item.copy ? (
                <p className="mt-3 flex-1 leading-relaxed text-ink/75">
                  <RichText text={item.copy} />
                </p>
              ) : null}
              {external ? (
                <a href={item.href} className={className}>
                  Open
                </a>
              ) : (
                <Link href={item.href} className={className}>
                  Open
                </Link>
              )}
            </article>
          );
        })}
      </section>
    </>
  );
}
