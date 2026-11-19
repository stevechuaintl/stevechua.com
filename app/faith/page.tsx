import Image from "next/image";
import Link from "next/link";
import { ArticleGrid } from "@/components/article-card";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { ButtonLink } from "@/components/ui";
import { liveArticles } from "@/lib/articles";
import { pageMeta } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = pageMeta({
  title: "Faith & Ministry",
  description:
    "Transform the heart to transform the world. Steve Chua’s faith, ministry, Free To Be Me, and the Identity Encounter.",
  path: "/faith",
  image: "/images/net/Sunset-through-the-trees-616806.jpg",
});

export default function FaithPage() {
  const articles = liveArticles("stained");

  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Faith & Ministry", path: "/faith" },
        ])}
      />
      <header className="bg-[#f3ebe1]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-7">
            <p className="font-sans text-xs font-medium tracking-[0.2em] text-taupe-deep uppercase">
              Faith & ministry
            </p>
            <h1 className="mt-4 font-serif text-5xl leading-[1.02] font-medium md:text-7xl">
              Transform the heart to transform the world.
            </h1>
            <p className="mt-6 max-w-xl text-xl leading-relaxed text-ink/80">
              When God transforms your heart, you are equipped to transform the world around you.
              Steve’s mission is to see the transforming power of God’s love change hearts, and then
              to see that love change the world.
            </p>
          </div>
          <div className="md:col-span-5">
            <Image
              src="/images/net/DAD4.png"
              alt="Steve Chua"
              width={480}
              height={532}
              className="mx-auto h-auto w-full max-w-xs"
              priority
            />
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-12">
        <div className="md:col-span-7">
          <h2 className="font-serif text-4xl font-medium">Ministry</h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/85">
            <p>
              Steve and his wife Barbara are the founding pastors of Life as One Church in Claremont,
              California. Serving in ministry since 1991, he carries a message of identity and
              destiny: you were made for more than the story that fear or shame has been telling.
            </p>
            <p>
              There is no greater joy for him than for people to encounter the tangible love of the
              Father, and to watch a changed life change the lives around it. A friend used to tell
              him, “You can’t give what you’re not receiving.” You cannot transform the world if you
              yourself are not being transformed.
            </p>
            <p>
              That same conviction now travels with him into executive coaching. The faith is not a
              footnote. It is the ground under the work.{" "}
              <Link href="/about" className="text-olive-deep underline underline-offset-4">
                Read the coaching biography
              </Link>
              .
            </p>
          </div>
        </div>
        <Image
          src="/images/net/Sunset-through-the-trees-616806.jpg"
          alt="Sunlight through trees"
          width={2500}
          height={1670}
          className="h-full w-full object-cover md:col-span-5"
        />
      </section>

      <section className="border-y border-line bg-[#f3ebe1]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2">
          <Image
            src="/images/book/free-to-be-me-audiobook-cover.jpg"
            alt="Cover of the Free To Be Me audiobook"
            width={500}
            height={500}
            className="h-auto w-full max-w-sm"
          />
          <div>
            <h2 className="font-serif text-4xl font-medium">Free To Be Me</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/80">
              With insights from his life and career, Steve shares how true identity unlocks destiny.
              The book, written with Barbara Chua, helps you embrace your original design and set
              down the false mindsets that keep joy, freedom, and fulfillment out of reach.
            </p>
            <div className="mt-6">
              <ButtonLink href="/resources/spiritual/free-to-be-me">Read about the book</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-10 md:grid-cols-2">
          <article>
            <h2 className="font-serif text-4xl font-medium">Identity Encounter</h2>
            <p className="mt-4 leading-relaxed text-ink/80">
              A teaching series to help you discover your original design and open a pathway of love
              and acceptance. Seven sessions, aimed at personal healing and an identity breakthrough.
            </p>
            <p className="mt-4">
              <Link
                href="/resources/spiritual"
                className="font-sans text-sm text-olive-deep underline-offset-4 hover:underline"
              >
                See the course, DVD, and workbook
              </Link>
            </p>
          </article>
          <article>
            <h2 className="font-serif text-4xl font-medium">Listening Prayer Meditation</h2>
            <p className="mt-4 leading-relaxed text-ink/80">
              Chapter 21 of Free To Be Me invites a recorded listening prayer. Give yourself an
              uninterrupted hour and a half. It is a free video.
            </p>
            <div className="mt-6 aspect-video w-full bg-ink">
              <iframe
                className="h-full w-full"
                src="https://www.youtube.com/embed/TgTTMiHz5OI"
                title="Free To Be Me: Listening Prayer Meditation"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </article>
        </div>
      </section>

      <section className="border-t border-line bg-cream/50">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-serif text-4xl font-medium">From the writing</h2>
          <div className="mt-8">
            <ArticleGrid articles={articles} />
          </div>
        </div>
      </section>
    </>
  );
}
