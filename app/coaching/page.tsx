import Image from "next/image";
import { ContactLink } from "@/components/contact-provider";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { RichText } from "@/components/rich-text";
import { Testimonials } from "@/components/testimonials";
import { Kicker } from "@/components/ui";
import { anchorId, arrowLinks, getCopy, imagePaths } from "@/lib/copy";
import { pageMeta } from "@/lib/seo";

const copy = getCopy();

export const metadata = pageMeta({
  title: "Coaching",
  description: copy.coaching.intro.fields.body || copy.sitewide.metaDescription,
  path: "/coaching",
  image: imagePaths(copy.aboutPhotos.fields.Primary || "")[1] || "/images/net/IMG_2692.jpeg",
});

export default function CoachingPage() {
  const photo = imagePaths(copy.aboutPhotos.fields.Primary || "")[1] || "/images/net/IMG_2692.jpeg";
  const insightLink = arrowLinks(copy.coaching.insight.fields.link || "")[0];

  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Coaching", path: "/coaching" },
        ])}
      />
      <header className="border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
          <div>
            <Kicker>{copy.coaching.intro.fields.eyebrow}</Kicker>
            <h1 className="mt-4 font-serif text-5xl leading-[1.05] font-medium md:text-7xl">
              {copy.coaching.intro.fields.h1}
            </h1>
            <p className="mt-6 max-w-xl text-xl leading-relaxed text-ink/80">
              <RichText text={copy.coaching.intro.fields.body || ""} />
            </p>
            <div className="mt-8">
              <ContactLink>{copy.coaching.intro.fields.button}</ContactLink>
            </div>
          </div>
          <Image
            src={photo}
            alt="Steve Chua in a coaching conversation"
            width={640}
            height={431}
            className="h-auto w-full object-cover"
            priority
          />
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-serif text-4xl font-medium">{copy.home.focusesHeading}</h2>
        <div className="mt-12 grid gap-12">
          {copy.coaching.focuses.map((focus, index) => (
            <article key={focus.heading} id={anchorId(focus.heading)} className="scroll-mt-28 border-t border-line pt-8">
              <p className="font-sans text-xs text-olive">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-serif text-4xl font-medium">{focus.heading}</h3>
              {focus.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="mt-4 max-w-3xl text-lg leading-relaxed text-ink/80">
                  <RichText text={paragraph} />
                </p>
              ))}
            </article>
          ))}
        </div>
      </section>

      <section id="approach" className="scroll-mt-24 border-y border-line bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <Kicker>Approach</Kicker>
          <h2 className="mt-3 font-serif text-4xl font-medium md:text-5xl">Three coaching pillars</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {copy.coaching.pillars.map((pillar) => (
              <article key={pillar.heading}>
                <h3 className="font-serif text-3xl leading-tight font-medium">{pillar.heading}</h3>
                {pillar.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)} className="mt-4 leading-relaxed text-ink/80">
                    <RichText text={paragraph} />
                  </p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      <Testimonials quotes={copy.quotes} note={copy.sitewide.confidentiality} />

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2">
        <div>
          <Kicker>InsightOut</Kicker>
          <h2 className="mt-3 font-serif text-4xl font-medium">{copy.coaching.insight.fields.heading}</h2>
          <p className="mt-4 leading-relaxed text-ink/80">{copy.coaching.insight.fields.body}</p>
          {insightLink ? (
            <p className="mt-6">
              <a href={insightLink.href} className="font-sans text-sm text-olive-deep underline-offset-4 hover:underline">
                {insightLink.label}
              </a>
            </p>
          ) : null}
        </div>
        <Image src={photo} alt="Steve Chua coaching" width={640} height={431} className="h-auto w-full object-cover" />
      </section>

      <section className="border-t border-line bg-ink text-cream">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-20 md:flex-row md:items-end">
          <div>
            <h2 className="font-serif text-5xl font-medium">{copy.coaching.closing.fields.heading}</h2>
            <p className="mt-4 max-w-xl text-lg text-cream/75">{copy.coaching.closing.fields.body}</p>
          </div>
          <ContactLink tone="gold">{copy.coaching.closing.fields.button}</ContactLink>
        </div>
      </section>
    </>
  );
}
