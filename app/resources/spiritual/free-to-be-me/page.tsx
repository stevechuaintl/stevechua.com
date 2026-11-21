import Image from "next/image";
import { BuyDirect } from "@/components/BuyDirect";
import { JigsawBanner } from "@/components/jigsaw";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { LiteYouTube } from "@/components/lite-youtube";
import { RichText } from "@/components/rich-text";
import { ButtonLink, Kicker } from "@/components/ui";
import { formatUsd } from "@/lib/commerce";
import { getCopy, imagePath } from "@/lib/copy";
import { pageMeta } from "@/lib/seo";
import { absoluteUrl, personJsonLd, productById, testimonials } from "@/lib/site";

const copy = getCopy();
const audio = productById("free-to-be-me-audiobook");
const cover = audio.cover || "/images/book/free-to-be-me-audiobook-cover.jpg";

export const metadata = pageMeta({
  title: copy.book.page.fields.h1 || "Free To Be Me",
  description: copy.book.about.paragraphs[0] || "",
  path: "/resources/spiritual/free-to-be-me",
  image: cover,
});

function isoDuration(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const hours = value.match(/(\d+)\s*hrs?/);
  const mins = value.match(/(\d+)\s*mins?/);
  if (!hours) return undefined;
  return `PT${hours[1]}H${mins?.[1] ?? "0"}M`;
}

function youtubeId(url: string | undefined): string {
  return url?.match(/embed\/([\w-]+)/)?.[1] || "";
}

export default function FreeToBeMePage() {
  const printed = productById("free-to-be-me-book");
  const meditation = productById("listening-prayer-meditation");
  const videoId = youtubeId(meditation.youtube);
  const signature = imagePath(copy.book.note.fields.signature || "/images/net/stevesig.png");
  const buttons = audio.purchase?.buttons ?? [];

  const bookSchema = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: "Free To Be Me: Unlocking All You Were Created To Be",
    url: absoluteUrl("/resources/spiritual/free-to-be-me"),
    image: absoluteUrl(cover),
    author: (audio.authors ?? ["Steve Chua", "Barbara Chua"]).map((name) =>
      name === "Steve Chua" ? { "@id": personJsonLd["@id"] } : { "@type": "Person", name, url: "https://www.barbarachua.com" },
    ),
    workExample: [
      {
        "@type": "Audiobook",
        name: audio.title,
        bookFormat: "https://schema.org/AudiobookFormat",
        readBy: { "@type": "Person", name: audio.narrator || "Steve Chua" },
        duration: isoDuration(audio.duration),
        datePublished: audio.audibleReleaseDate,
        url: audio.audibleUrl,
        identifier: audio.audibleAsin
          ? { "@type": "PropertyValue", propertyID: "ASIN", value: audio.audibleAsin }
          : undefined,
        offers:
          audio.price != null
            ? {
                "@type": "Offer",
                price: audio.price,
                priceCurrency: audio.currency || "USD",
                url: audio.audibleUrl,
              }
            : undefined,
      },
      {
        "@type": "Book",
        name: "Free To Be Me",
        bookFormat: "https://schema.org/Paperback",
        datePublished: printed.published,
        url: printed.url,
        identifier: printed.amazonAsin
          ? { "@type": "PropertyValue", propertyID: "ASIN", value: printed.amazonAsin }
          : undefined,
      },
    ],
  };

  return (
    <>
      <JsonLd data={bookSchema} />
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "Spiritual Resources", path: "/resources/spiritual" },
          { name: "Free To Be Me", path: "/resources/spiritual/free-to-be-me" },
        ])}
      />
      <JigsawBanner>
        <Kicker>Book and audiobook</Kicker>
        <h1 className="mt-4 font-serif text-4xl leading-tight font-medium md:text-6xl">{copy.book.page.fields.h1}</h1>
        <p className="mt-3 font-serif text-2xl">{copy.book.page.fields.subtitle}</p>
      </JigsawBanner>
      <header className="border-b border-line bg-[#f3ebe1]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Image
              src="/images/book/free-to-be-me-mockup.jpg"
              alt="Free To Be Me, the book by Steve and Barbara Chua"
              width={453}
              height={467}
              priority
              className="h-auto w-full max-w-md"
            />
            <div className="mt-5 flex items-end gap-4">
              <Image
                src="/images/book/free-to-be-me-front.jpg"
                alt="Front cover of Free To Be Me"
                width={1770}
                height={2775}
                className="h-36 w-auto"
              />
              <a href={audio.audibleUrl} className="block">
                <Image
                  src="/images/book/free-to-be-me-audible-qr.png"
                  alt="QR code for the Free To Be Me audiobook on Audible"
                  width={480}
                  height={480}
                  className="h-28 w-28 bg-paper p-1"
                />
                <span className="mt-2 block font-sans text-xs text-ink/70">Audiobook on Audible</span>
              </a>
            </div>
          </div>
          <div className="md:col-span-7">
            <p className="font-sans text-sm tracking-wide text-taupe-deep">{copy.book.page.fields.byline}</p>
            {audio.price != null ? (
              <p className="mt-6 font-serif text-4xl">{formatUsd(audio.price)}</p>
            ) : null}
            <div className="mt-8 flex flex-wrap gap-3">
              {buttons.map((button, index) => (
                <ButtonLink key={button.href} href={button.href} tone={index === 0 ? "gold" : "ghost"}>
                  {button.label}
                </ButtonLink>
              ))}
            </div>
            <BuyDirect />
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-3xl px-5 py-16">
        <h2 className="font-serif text-4xl font-medium">{copy.book.about.heading}</h2>
        <div className="mt-6 space-y-4 text-lg leading-relaxed">
          {copy.book.about.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>
              <RichText text={paragraph} />
            </p>
          ))}
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-3xl px-5 py-16">
          <h2 className="font-serif text-4xl font-medium">{copy.book.note.heading}</h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed">
            {copy.book.note.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>
                <RichText text={paragraph} />
              </p>
            ))}
          </div>
          <Image src={signature} alt="Signature of Steve Chua" width={780} height={436} className="mt-6 h-auto w-48" />
        </div>
      </section>

      <section className="border-y border-line bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-serif text-4xl font-medium">Endorsements</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {testimonials.book_endorsements_FreeToBeMe.map((item) => (
              <blockquote key={item.name} className="border-t-2 border-gold pt-5">
                <p className="font-serif text-2xl leading-snug">“{item.quote}”</p>
                <footer className="mt-4 font-sans text-sm text-taupe-deep">
                  {item.name}
                  {item.title ? ` — ${item.title}` : ""}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section id="meditation" className="scroll-mt-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-4xl font-medium">{copy.book.meditation.heading}</h2>
            {copy.book.meditation.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="mt-4 leading-relaxed text-ink/80">
                <RichText text={paragraph} />
              </p>
            ))}
          </div>
          {videoId ? <LiteYouTube id={videoId} title={meditation.title} /> : null}
        </div>
      </section>
    </>
  );
}
