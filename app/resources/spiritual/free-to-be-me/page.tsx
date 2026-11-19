import Image from "next/image";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { publicLink } from "@/lib/commerce";
import { ButtonLink, Kicker } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { absoluteUrl, personJsonLd, productById, testimonials } from "@/lib/site";

export const metadata = pageMeta({
  title: "Free To Be Me",
  description:
    "Free To Be Me: Unlocking All You Were Created To Be, by Steve Chua and Barbara Chua. The book, the audiobook narrated by Steve, and a free listening prayer meditation.",
  path: "/resources/spiritual/free-to-be-me",
  image: "/images/book/free-to-be-me-audiobook-cover.jpg",
});

export default function FreeToBeMePage() {
  const audio = productById("free-to-be-me-audiobook");
  const book = productById("free-to-be-me-book");
  const audioLink = publicLink(audio.purchase?.env);
  const meditation = productById("listening-prayer-meditation");

  const bookSchema = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: "Free To Be Me: Unlocking All You Were Created To Be",
    url: absoluteUrl("/resources/spiritual/free-to-be-me"),
    image: absoluteUrl(audio.cover || "/images/book/free-to-be-me-audiobook-cover.jpg"),
    author: [
      { "@id": personJsonLd["@id"] },
      { "@type": "Person", name: "Barbara Chua", url: "https://www.barbarachua.com" },
    ],
    workExample: [
      {
        "@type": "Audiobook",
        name: audio.title,
        bookFormat: "https://schema.org/AudiobookFormat",
        readBy: { "@type": "Person", name: "Steve Chua" },
        duration: "PT8H29M",
        datePublished: audio.audibleReleaseDate,
        url: audio.audibleUrl,
        identifier: {
          "@type": "PropertyValue",
          propertyID: "ASIN",
          value: audio.audibleAsin,
        },
      },
      {
        "@type": "Book",
        name: "Free To Be Me",
        bookFormat: "https://schema.org/Paperback",
        datePublished: book.published,
        url: book.url,
        identifier: {
          "@type": "PropertyValue",
          propertyID: "ASIN",
          value: book.amazonAsin,
        },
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
      <header className="border-b border-line bg-[#f3ebe1]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-5">
            <Image
              src="/images/book/free-to-be-me-audiobook-cover.jpg"
              alt="Cover of the Free To Be Me audiobook by Steve and Barbara Chua"
              width={500}
              height={500}
              priority
              className="h-auto w-full max-w-md"
            />
          </div>
          <div className="md:col-span-7">
            <Kicker>Book & audiobook</Kicker>
            <h1 className="mt-4 font-serif text-5xl leading-tight font-medium md:text-6xl">
              Free To Be Me
            </h1>
            <p className="mt-3 font-sans text-sm tracking-wide text-taupe-deep">
              Unlocking All You Were Created To Be · Steve Chua and Barbara Chua
            </p>
            <p className="mt-6 text-lg leading-relaxed text-ink/80">
              Do you believe there is more to your life than you are experiencing? Are you held back
              by internal voices of doubt and fear? Steve shares transformative truths from his life
              and career: your true identity is the key to unlocking your destiny.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {audioLink && <ButtonLink href={audioLink}>Buy the audiobook</ButtonLink>}
              {audio.audibleUrl && (
                <ButtonLink href={audio.audibleUrl} tone={audioLink ? "ghost" : "gold"}>
                  Listen on Audible
                </ButtonLink>
              )}
              {book.url && (
                <ButtonLink href={book.url} tone="ghost">
                  Buy the book on Amazon
                </ButtonLink>
              )}
            </div>
            <p className="mt-4 font-sans text-sm text-ink/70">
              Audiobook narrated by Steve Chua · {audio.duration}
              {book.luluEbook ? (
                <>
                  {" "}
                  ·{" "}
                  <a className="underline" href={book.luluEbook}>
                    Ebook on Lulu
                  </a>
                </>
              ) : null}
            </p>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-3xl px-5 py-16">
        <h2 className="font-serif text-4xl font-medium">A note from Steve</h2>
        <p className="mt-6 text-lg leading-relaxed">
          I wrote this book to share my journey of identity transformation and the discoveries I made
          along the way. Through many challenges, I encountered God’s amazing kindness and grace,
          which transformed my brokenness and redeemed that which was lost. The good news is that He
          has restored my identity to its original design; He can do the same for you. I am excited
          to take you on a journey to discover that you are so much more than you ever imagined as
          you align with who God created you to be.
        </p>
        <Image
          src="/images/net/stevesig.png"
          alt="Steve Chua’s signature"
          width={780}
          height={436}
          className="mt-6 h-auto w-48"
        />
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
            <h2 className="font-serif text-4xl font-medium">{meditation.title}</h2>
            <p className="mt-4 leading-relaxed text-ink/80">{meditation.description}</p>
            <p className="mt-4 leading-relaxed text-ink/80">
              Give yourself an uninterrupted hour and a half. It is best to soak in the meditation
              and journal afterward.
            </p>
          </div>
          {meditation.youtube && (
            <div className="aspect-video bg-ink">
              <iframe
                className="h-full w-full"
                src={meditation.youtube}
                title="Free To Be Me: Listening Prayer Meditation"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
