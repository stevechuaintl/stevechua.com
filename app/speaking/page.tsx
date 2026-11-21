import Link from "next/link";
import { ContactLink } from "@/components/contact-provider";
import { JigsawBanner } from "@/components/jigsaw";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { Portrait } from "@/components/portrait";
import { RichText } from "@/components/rich-text";
import { Kicker } from "@/components/ui";
import { arrowLinks, buttonLabel, getCopy, titledItem } from "@/lib/copy";
import { pageMeta } from "@/lib/seo";
import { shotByPath } from "@/lib/site";

const copy = getCopy();
const SPEAKING = "speaking";
const photo = shotByPath("/images/steve-alt-1.jpg");

export const metadata = pageMeta({
  title: "Speaking",
  description: copy.speaking.intro,
  path: "/speaking",
  image: photo.src,
});

export default function SpeakingPage() {
  const topics = copy.speaking.topics.paragraphs.flatMap((paragraph) => {
    const match = paragraph.match(/^\d+\.\s+(.+)$/);
    return match ? [titledItem(match[1])] : [];
  });
  const church = copy.speaking.topics.paragraphs.find((paragraph) => !/^\d+\./.test(paragraph) && /church|faith/i.test(paragraph));
  const hear = arrowLinks(copy.speaking.hear.paragraphs.join(" · ") || copy.speaking.hear.items.join(" · "));

  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Speaking", path: "/speaking" },
        ])}
      />
      <JigsawBanner>
        <Kicker>{copy.speaking.eyebrow}</Kicker>
        <h1 className="mt-4 font-serif text-5xl leading-[1.05] font-medium md:text-6xl">{copy.speaking.title}</h1>
      </JigsawBanner>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2">
          <div>
            <p className="max-w-xl text-xl leading-relaxed text-ink/80">
              <RichText text={copy.speaking.intro} />
            </p>
            <div className="mt-8">
              <ContactLink inquiryType={SPEAKING}>{buttonLabel(copy.speaking.button, "Invite Steve to speak")}</ContactLink>
            </div>
          </div>
          <Portrait image={photo} priority sizes="(min-width: 768px) 420px, 100vw" className="aspect-[4/5] w-full" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-serif text-4xl font-medium">Topics</h2>
        {copy.speaking.topics.paragraphs[0] && !/^\d+\./.test(copy.speaking.topics.paragraphs[0]) ? (
          <p className="mt-4 max-w-2xl text-lg text-ink/75">{copy.speaking.topics.paragraphs[0]}</p>
        ) : null}
        <div className="mt-10 grid gap-px bg-line sm:grid-cols-2">
          {topics.map((topic, index) => (
            <article key={topic.title} className="bg-paper p-6 md:p-8">
              <p className="font-sans text-xs text-gold">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 font-serif text-2xl font-medium">{topic.title}</h3>
              <p className="mt-3 leading-relaxed text-ink/75">{topic.body}</p>
            </article>
          ))}
        </div>
        {church ? (
          <p className="mt-8 max-w-3xl leading-relaxed text-ink/75">
            <RichText text={church} />
          </p>
        ) : null}
      </section>

      <section className="border-y border-line bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-serif text-4xl font-medium">Formats</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {copy.speaking.formats.items.map((item) => {
              const parsed = titledItem(item);
              return (
                <li key={item} className="border border-line bg-paper p-6">
                  <h3 className="font-serif text-2xl font-medium">{parsed.title}</h3>
                  {parsed.body ? <p className="mt-2 text-ink/75">{parsed.body}</p> : null}
                </li>
              );
            })}
          </ul>
          {copy.speaking.formats.fields.note ? (
            <p className="mt-6 text-ink/70">{copy.speaking.formats.fields.note}</p>
          ) : null}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-serif text-3xl font-medium">Hear Steve first</h2>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
          {hear.map((item) => (
            <li key={item.href}>
              {item.href.startsWith("/") ? (
                <Link href={item.href} className="text-olive-deep underline-offset-4 hover:underline">
                  {item.label}
                </Link>
              ) : (
                <a href={item.href} className="text-olive-deep underline-offset-4 hover:underline">
                  {item.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line bg-ink text-cream">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-20 md:flex-row md:items-end">
          <div>
            <h2 className="font-serif text-5xl font-medium">{copy.speaking.cta.fields.heading}</h2>
            <p className="mt-4 max-w-xl text-lg text-cream/75">{copy.speaking.cta.fields.body}</p>
          </div>
          <ContactLink tone="gold" inquiryType={SPEAKING}>
            {buttonLabel(copy.speaking.cta.fields.button)}
          </ContactLink>
        </div>
      </section>
    </>
  );
}
