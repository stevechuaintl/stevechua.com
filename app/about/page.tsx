import { ContactLink } from "@/components/contact-provider";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { Portrait } from "@/components/portrait";
import { RichText } from "@/components/rich-text";
import { Kicker } from "@/components/ui";
import { buttonLabel, getCopy } from "@/lib/copy";
import { pageMeta } from "@/lib/seo";
import { headshot } from "@/lib/site";

const copy = getCopy();

export const metadata = pageMeta({
  title: "About",
  description: copy.about.paragraphs[0] || copy.sitewide.metaDescription,
  path: "/about",
  image: headshot.src,
});

export default function AboutPage() {
  const familyAt = copy.about.paragraphs.findIndex((paragraph) => /barbara|life as one/i.test(paragraph));
  const splitAt = familyAt === -1 ? copy.about.paragraphs.length : familyAt;
  const lead = copy.about.paragraphs.slice(0, splitAt);
  const family = copy.about.paragraphs.slice(splitAt);

  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <header className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <Kicker>{copy.about.fields.eyebrow}</Kicker>
          <h1 className="mt-4 max-w-4xl font-serif text-5xl leading-[1.02] font-medium md:text-7xl">
            {copy.about.fields.h1}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-olive-deep">{copy.sitewide.brandLine}</p>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-5">
          <Portrait image={headshot} priority sizes="(min-width: 768px) 420px, 100vw" className="aspect-[4/5] w-full" />
        </div>
        <div className="md:col-span-7">
          <div className="max-w-xl space-y-5 text-lg leading-relaxed">
            {lead.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>
                <RichText text={paragraph} />
              </p>
            ))}
          </div>
        </div>
      </section>

      {family.length > 0 ? (
        <section className="border-t border-line">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-12">
            <div className="md:col-span-5">
              <Portrait
                image={headshot.couple}
                sizes="(min-width: 768px) 420px, 100vw"
                className="aspect-[4/5] w-full"
                position="50% 20%"
              />
            </div>
            <div className="max-w-xl space-y-5 text-lg leading-relaxed md:col-span-7">
              {family.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>
                  <RichText text={paragraph} />
                </p>
              ))}
              {copy.about.fields.closing ? <p className="font-serif text-3xl">{copy.about.fields.closing}</p> : null}
              <div>
                <ContactLink inquiryType="one-on-one-coaching">{buttonLabel(copy.about.fields.button)}</ContactLink>
              </div>
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
