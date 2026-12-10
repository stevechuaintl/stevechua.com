import Link from "next/link";
import Image from "next/image";
import { ContactLink } from "@/components/contact-provider";
import { JigsawBanner } from "@/components/jigsaw";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { RichText } from "@/components/rich-text";
import { getCopy } from "@/lib/copy";
import { productById } from "@/lib/site";

const base = "/resources/spiritual/identity-encounter";

export function IdentityEncounter({ lang }: { lang: "en" | "zh" }) {
  const copy = getCopy();
  const product = productById("identity-encounter");
  const editions = product.editions ?? [];
  const english = copy.identity.english;
  const chinese = copy.identity.chinese;

  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "Spiritual Resources", path: "/resources/spiritual" },
          { name: copy.identity.page.fields.h1 || "Identity Encounter", path: lang === "zh" ? `${base}/zh` : base },
        ])}
      />
      <JigsawBanner>
        <p className="font-sans text-sm">
          <Link href="/resources/spiritual" className="underline-offset-4 hover:underline">
            Spiritual resources
          </Link>
        </p>
        <h1 className="mt-4 font-serif text-4xl font-medium md:text-6xl">{copy.identity.page.fields.h1}</h1>
      </JigsawBanner>
      <header className="border-b border-line bg-[#f3ebe1]">
        <div className="mx-auto max-w-5xl px-5 py-12">
          <p className="text-xl leading-relaxed text-ink/80">{copy.identity.page.fields.subtitle}</p>
          <div className="mt-8 grid items-start gap-6 md:grid-cols-[1.3fr_0.7fr]">
            <figure>
              <Image
                src="/images/book/identity-encounter-en.jpg"
                alt="Identity Encounter with Steve Chua"
                width={960}
                height={540}
                className="h-auto w-full"
              />
              <figcaption className="mt-2 font-sans text-xs tracking-wide text-taupe-deep uppercase">
                Identity Encounter
              </figcaption>
            </figure>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1">
              <figure>
                <div className="flex aspect-[3/4] items-center justify-center border border-dashed border-ink/30 bg-paper px-4 text-center">
                  <p className="font-sans text-sm leading-relaxed text-ink/70">
                    English workbook
                    <span className="mt-2 block text-xs tracking-wide uppercase">Cover coming</span>
                  </p>
                </div>
                <figcaption className="mt-2 font-sans text-xs tracking-wide text-taupe-deep uppercase">
                  English workbook
                </figcaption>
              </figure>
              <figure>
                <Image
                  src="/images/book/identity-encounter-zh-workbook.jpg"
                  alt="Identity Encounter Chinese workbook cover"
                  width={1220}
                  height={1600}
                  className="h-auto w-full"
                />
                <figcaption className="mt-2 font-sans text-xs tracking-wide text-taupe-deep uppercase">
                  Chinese workbook
                </figcaption>
              </figure>
            </div>
          </div>
          <nav aria-label="Language" className="mt-8 flex gap-3 font-sans text-sm">
            {editions.map((edition) => {
              const href = edition.lang === "zh" ? `${base}/zh` : base;
              const current = edition.lang === lang;
              return (
                <Link
                  key={edition.lang}
                  href={href}
                  hrefLang={edition.lang === "zh" ? "zh-Hans" : "en"}
                  aria-current={current ? "page" : undefined}
                  className={`px-4 py-2 ${current ? "bg-ink text-cream" : "border border-line bg-cream"}`}
                >
                  {edition.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <div className="mx-auto grid max-w-3xl gap-12 px-5 py-16">
        <article className={lang === "en" ? "border-l-2 border-gold pl-6" : "pl-6"}>
          <h2 className="font-serif text-4xl font-medium">{english.heading}</h2>
          {english.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="mt-4 text-lg leading-relaxed">
              <RichText text={paragraph} />
            </p>
          ))}
          {editions.find((edition) => edition.lang === "en")?.status === "coming-soon" && english.fields["status line"] ? (
            <p className="mt-4 leading-relaxed text-ink/80">{english.fields["status line"]}</p>
          ) : null}
          {english.fields.button ? (
            <div className="mt-6">
              <ContactLink>{english.fields.button}</ContactLink>
            </div>
          ) : null}
        </article>

        <article lang="zh-Hans" className={lang === "zh" ? "border-l-2 border-gold pl-6" : "pl-6"}>
          <h2 className="font-serif text-4xl font-medium">{editions.find((edition) => edition.lang === "zh")?.label || "中文"}</h2>
          {chinese.fields["English line"] ? <p className="mt-4 leading-relaxed">{chinese.fields["English line"]}</p> : null}
          {chinese.fields["Chinese line"] ? <p className="mt-3 text-xl leading-relaxed">{chinese.fields["Chinese line"]}</p> : null}
          {chinese.fields.button ? (
            <div className="mt-6">
              <ContactLink>{chinese.fields.button}</ContactLink>
            </div>
          ) : null}
        </article>
      </div>
    </>
  );
}
