import Image from "next/image";
import Link from "next/link";
import { ArticleGrid } from "@/components/article-card";
import { NewsletterForm } from "@/components/forms";
import { ButtonLink, Kicker } from "@/components/ui";
import { liveArticles } from "@/lib/articles";
import { getPodcast } from "@/lib/podcast";
import { pageMeta } from "@/lib/seo";
import { site, testimonials } from "@/lib/site";

export const revalidate = 3600;

export const metadata = pageMeta({
  title: "Steve Chua · Executive Life and Leadership Coach",
  description:
    "Executive life and leadership coaching with Steve Chua. Work on culture, communication, and the person doing the leading.",
  path: "/",
  absolute: true,
});

const focuses = [
  ["Creating culture", "What the organization rewards when no one is announcing the values."],
  ["Enhancing communication", "Saying the true thing in a way people can actually use."],
  ["Relationship building", "Trust as a practice, not a poster."],
  ["Developing teams", "People who can carry the work without you in every room."],
  ["Troubleshooting", "The constraint underneath the problem that keeps returning."],
  ["Balancing life", "A calendar that can survive the ambition."],
  ["Discovering identity", "Leading from who you are, not only from the title."],
  ["Finding purpose", "The work that is yours to do next."],
];

export default async function HomePage() {
  const plain = liveArticles("plain");
  const featured = plain.filter((article) => article.featured);
  const featuredSlugs = new Set(featured.map((article) => article.slug));
  const latest = plain.filter((article) => !featuredSlugs.has(article.slug)).slice(0, 6);
  const podcast = await getPodcast();
  const latestEpisode = podcast.episodes[0];
  const quote = testimonials.coaching_clients[0];

  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl items-end gap-10 px-5 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-7">
            <Kicker>Executive life and leadership coaching</Kicker>
            <h1 className="mt-5 font-serif text-6xl leading-[0.95] font-medium tracking-tight md:text-8xl">
              Transform Your Life.
              <span className="mt-2 block">Transform Your World.</span>
            </h1>
            <p className="mt-8 max-w-xl text-xl leading-relaxed text-ink/80">
              I work with executives and founders on the heart of the organization: culture,
              communication, and the person doing the leading. The aim is a breakthrough that holds,
              inside the company and beyond it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Book a free 30-min chat</ButtonLink>
              <ButtonLink href="/coaching" tone="ghost">
                See the coaching
              </ButtonLink>
            </div>
          </div>
          <div className="md:col-span-5">
            <Image
              src="/images/net/_G0A5537.jpeg"
              alt="Steve Chua, in a suit, standing by a wooden door"
              width={2500}
              height={1674}
              priority
              className="h-auto w-full object-cover"
            />
            <p className="mt-3 font-sans text-xs tracking-[0.16em] text-taupe-deep uppercase">
              Claremont, California
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex items-end justify-between gap-6">
          <h2 className="font-serif text-4xl font-medium md:text-5xl">Coaching focuses</h2>
          <Link href="/coaching" className="hidden font-sans text-sm text-olive-deep underline-offset-4 hover:underline sm:inline">
            The full approach
          </Link>
        </div>
        <ol className="mt-10 grid gap-px bg-line sm:grid-cols-2">
          {focuses.map(([title, copy], index) => (
            <li key={title} className="bg-paper p-6 md:p-8">
              <p className="font-sans text-xs text-gold">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 font-serif text-3xl font-medium">{title}</h3>
              <p className="mt-2 leading-relaxed text-ink/75">{copy}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-line bg-olive-deep text-cream">
        <blockquote className="mx-auto max-w-4xl px-5 py-20">
          <p className="font-serif text-3xl leading-snug font-medium md:text-4xl">“{quote.quote}”</p>
          <footer className="mt-6 font-sans text-sm tracking-wide text-gold">{quote.attribution}</footer>
        </blockquote>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-12">
        <div className="md:col-span-5">
          <Image
            src="/images/net/REBRANDupdated.jpg"
            alt="Cover art for Transformational Leadership: From the Insight Out"
            width={1400}
            height={1400}
            className="h-auto w-full max-w-sm"
          />
        </div>
        <div className="md:col-span-7">
          <Kicker>Podcast</Kicker>
          <h2 className="mt-3 font-serif text-4xl font-medium md:text-5xl">{site.podcast.currentName}</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink/80">
            With Pete Cafarchio. Practical conversations for leaders who are done managing symptoms
            and ready to work from the inside out.
          </p>
          {latestEpisode && (
            <p className="mt-6 border-l-2 border-gold pl-4">
              <span className="block font-sans text-xs tracking-[0.16em] text-taupe-deep uppercase">
                Latest episode
              </span>
              <a href={latestEpisode.link} className="mt-1 block font-serif text-2xl hover:text-olive-deep">
                {latestEpisode.title}
              </a>
            </p>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/podcast">All episodes</ButtonLink>
            <ButtonLink href={site.podcast.apple} tone="ghost">
              Apple Podcasts
            </ButtonLink>
            <ButtonLink href={site.podcast.spotify} tone="ghost">
              Spotify
            </ButtonLink>
          </div>
        </div>
      </section>

      {(featured.length > 0 || latest.length > 0) && (
        <section className="border-t border-line bg-cream/60">
          <div className="mx-auto max-w-6xl px-5 py-20">
            {featured.length > 0 && (
              <>
                <h2 className="font-serif text-4xl font-medium">Featured</h2>
                <div className="mt-8">
                  <ArticleGrid articles={featured.slice(0, 6)} />
                </div>
              </>
            )}
            {latest.length > 0 && (
              <>
                <h2 className={`font-serif text-4xl font-medium ${featured.length ? "mt-16" : ""}`}>
                  Latest writing
                </h2>
                <div className="mt-8">
                  <ArticleGrid articles={latest} />
                </div>
              </>
            )}
            <p className="mt-8">
              <Link href="/blog" className="font-sans text-sm text-olive-deep underline-offset-4 hover:underline">
                Visit the blog
              </Link>
            </p>
          </div>
        </section>
      )}

      <section className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2">
          <div>
            <Kicker>Resources</Kicker>
            <h2 className="mt-3 font-serif text-4xl font-medium">A place to start</h2>
            <p className="mt-4 max-w-md leading-relaxed text-ink/80">
              The Thinking Wavelength Assessment is a short, self-scored look at how you handle risk,
              change, and ambiguity. The rest of the library sits beside it.
            </p>
            <div className="mt-6">
              <ButtonLink href="/resources/leadership/thinking-wavelength-assessment">
                Take the assessment
              </ButtonLink>
            </div>
          </div>
          <div className="border border-line bg-cream p-8">
            <h2 className="font-serif text-3xl font-medium">Notes, occasionally</h2>
            <p className="mt-3 leading-relaxed text-ink/80">
              A short list for new essays and the occasional note from the coaching work.
            </p>
            <div className="mt-6">
              <NewsletterForm />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink text-cream">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-20 md:flex-row md:items-end">
          <div>
            <h2 className="font-serif text-5xl leading-tight font-medium">
              Begin with a conversation.
            </h2>
            <p className="mt-4 max-w-lg text-lg text-cream/75">
              Thirty minutes. No package to buy. We will know quickly whether coaching is the right next step.
            </p>
          </div>
          <ButtonLink href="/contact" tone="gold">
            Book a free 30-min chat
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
