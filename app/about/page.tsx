import Image from "next/image";
import Link from "next/link";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { ButtonLink, Kicker } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About",
  description:
    "Steve Chua is an executive life and leadership coach, author, and founding pastor of Life as One Church in Claremont, California, with his wife Barbara.",
  path: "/about",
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
        <div className="mx-auto grid max-w-6xl items-end gap-10 px-5 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-7">
            <Kicker>About</Kicker>
            <h1 className="mt-4 font-serif text-5xl leading-[1.02] font-medium md:text-7xl">
              Better people create a better company.
            </h1>
          </div>
          <p className="text-xl leading-relaxed text-ink/80 md:col-span-5">
            Steve Chua works with leaders who want the organization, and their own life, to be able
            to tell the truth at the same time.
          </p>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-5">
          <Image
            src="/images/net/_G0A5537.jpeg"
            alt="Portrait of Steve Chua"
            width={2500}
            height={1674}
            className="h-auto w-full object-cover"
            priority
          />
        </div>
        <div className="md:col-span-7">
          <div className="max-w-xl space-y-5 text-lg leading-relaxed">
            <p>
              Steve Chua is an executive life and leadership coach. He helps leaders find identity
              and purpose in their work, and, more importantly, in the personal life that has to hold
              it. He is motivated by a simple conviction: better people create a better company.
            </p>
            <p>
              Since 1993 he has served in executive leadership for nonprofit organizations in the
              United Kingdom, Canada, and the United States. Trained in counseling, he became a
              sought-after troubleshooter for international leaders and their organizations, and a
              conference speaker with one repeating invitation: transform your life to transform your
              world.
            </p>
            <p>
              He and his wife, Barbara, are the founding pastors of Life as One Church in Claremont,
              California. That long work of pastoring, counseling, and nonprofit leadership is the
              ground under the coaching. He is gifted at helping people resolve what the past is
              still asking of them, so the present can have clarity, purpose, and a plan.
            </p>
            <p>
              More recently the work has been with startups, nonprofits, and multi-billion-dollar
              corporations. The style stays personal and relational: establish a healthy culture, then
              equip the leader to carry it. He is co-founder of From The InsightOut and host, with
              Pete Cafarchio, of Transformational Leadership: From the Insight Out. He is the author,
              with Barbara, of Free To Be Me.
            </p>
            <p>Steve lives in Claremont, California, with Barbara. They have five children.</p>
          </div>
          <p className="mt-8">
            <Link href="/faith" className="font-sans text-sm text-olive-deep underline-offset-4 hover:underline">
              Learn more about Steve’s faith and ministry →
            </Link>
          </p>
          <div className="mt-8">
            <ButtonLink href="/contact">Book a free 30-min chat</ButtonLink>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-16 md:grid-cols-2">
          <Image
            src="/images/intl/Screen-Shot-2023-08-28-at-8.26.44-PM.png"
            alt="Steve Chua outside a glass office building"
            width={1462}
            height={836}
            className="h-full w-full object-cover"
          />
          <Image
            src="/images/net/IMG_2692.jpeg"
            alt="Steve Chua in a coaching conversation"
            width={640}
            height={431}
            className="h-full w-full object-cover"
          />
        </div>
      </section>
    </>
  );
}
