import Image from "next/image";
import { ContactLink } from "@/components/contact-provider";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { RichText } from "@/components/rich-text";
import { Kicker } from "@/components/ui";
import { getCopy, imagePaths } from "@/lib/copy";
import { pageMeta } from "@/lib/seo";

const copy = getCopy();
const photos = imagePaths(copy.aboutPhotos.fields.Primary || "");
const primary = photos[0] || "/images/net/_G0A5537.jpeg";
const secondary = photos[1] || "";

export const metadata = pageMeta({
  title: "About",
  description: copy.about.paragraphs[0] || copy.sitewide.metaDescription,
  path: "/about",
  image: primary,
});

export default function AboutPage() {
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
          <Image
            src={primary}
            alt="Portrait of Steve Chua"
            width={2500}
            height={1674}
            className="h-auto w-full object-cover"
            priority
          />
        </div>
        <div className="md:col-span-7">
          <div className="max-w-xl space-y-5 text-lg leading-relaxed">
            {copy.about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>
                <RichText text={paragraph} />
              </p>
            ))}
          </div>
          {copy.about.fields.closing ? (
            <p className="mt-8 font-serif text-3xl">{copy.about.fields.closing}</p>
          ) : null}
          <div className="mt-8">
            <ContactLink>{copy.about.fields.button}</ContactLink>
          </div>
        </div>
      </section>

      {secondary ? (
        <section className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <Image
              src={secondary}
              alt="Steve Chua in a coaching conversation"
              width={640}
              height={431}
              className="h-auto w-full max-w-3xl object-cover"
            />
          </div>
        </section>
      ) : null}
    </>
  );
}
