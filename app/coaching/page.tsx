import Image from "next/image";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { ButtonLink, Kicker } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { site, testimonials } from "@/lib/site";

export const metadata = pageMeta({
  title: "Executive Coaching",
  description:
    "Executive life and leadership coaching with Steve Chua: culture, communication, identity, and a free 30-minute conversation to begin.",
  path: "/coaching",
  image: "/images/net/IMG_2692.jpeg",
});

const focuses = [
  ["Creating culture", "Healthier people make healthier companies. The culture is the evidence."],
  ["Enhancing communication", "Expectations, repair, and the conversations leaders postpone."],
  ["Relationship building", "Trust accounts are built in ordinary moments, then spent under pressure."],
  ["Developing teams", "Ownership needs room. So does a leader who can step back."],
  ["Troubleshooting", "Repeated problems are usually a system, not a motivation speech."],
  ["Balancing life", "The role and the rest of life have to be able to live in the same week."],
  ["Discovering identity", "Confidence in who you are changes the value you add."],
  ["Finding purpose", "The next chapter asks for a truer aim than the last title."],
];

const pillars = [
  {
    title: "Personal transformation to collective transformation",
    copy: "Whether in a small startup or a multinational, people are the building blocks of the company. When people are well in their lives, inside and outside the workplace, they make better decisions, enjoy more of the work, and form relationships that last. Healthier individuals make healthier companies.",
  },
  {
    title: "Cultures that thrive, not just survive",
    copy: "Transactional cultures wear people out. Sustainable cultures are built through trust and honor, where people bring their best because honesty, accountability, and encouragement are how the room actually works.",
  },
  {
    title: "Operating from being, not only doing",
    copy: "When people are confident in their identity, ability, and passion, they add value in a way that is particular to them. A culture that makes that safe is not a luxury. It is how a healthy workplace holds together.",
  },
];

const engagements = [
  {
    title: "The leader",
    copy: "Clarity, identity, and the inner work that changes how you lead.",
  },
  {
    title: "The relationships",
    copy: "Trust, communication, and the people the work depends on.",
  },
  {
    title: "Both",
    copy: "A fuller engagement when the role and the relationships need to move together.",
  },
];

export default function CoachingPage() {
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
            <Kicker>Coaching</Kicker>
            <h1 className="mt-4 font-serif text-5xl leading-[1.05] font-medium md:text-7xl">
              Healthy leaders create healthy organizations.
            </h1>
            <p className="mt-6 max-w-xl text-xl leading-relaxed text-ink/80">
              Steve helps leaders find identity and purpose in the work, and in the life that has to
              carry it. Better people create a better company.
            </p>
            <div className="mt-8">
              <ButtonLink href="/contact">Book a free 30-min chat</ButtonLink>
            </div>
          </div>
          <Image
            src="/images/net/IMG_2692.jpeg"
            alt="Steve Chua coaching a client at a table"
            width={640}
            height={431}
            className="h-auto w-full object-cover"
            priority
          />
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-20" aria-labelledby="who">
        <h2 id="who" className="font-serif text-4xl font-medium">
          Who it is for
        </h2>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink/80">
          Executives, founders, and senior leaders who are capable and still stuck. The work may look
          like culture, a team that will not move, a transition, or a life that has become all role
          and no room. Steve has worked with startups, nonprofits, and multi-billion-dollar companies,
          and he brings a relational style to all three.
        </p>
        <ol className="mt-12 grid gap-8 sm:grid-cols-2">
          {focuses.map(([title, copy], index) => (
            <li key={title} className="border-t border-line pt-5">
              <p className="font-sans text-xs text-olive">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-serif text-3xl font-medium">{title}</h3>
              <p className="mt-2 leading-relaxed text-ink/75">{copy}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="approach" className="scroll-mt-24 border-y border-line bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <Kicker>Approach</Kicker>
          <h2 className="mt-3 max-w-2xl font-serif text-4xl font-medium md:text-5xl">
            Three pillars
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {pillars.map((pillar) => (
              <article key={pillar.title}>
                <h3 className="font-serif text-3xl leading-tight font-medium">{pillar.title}</h3>
                <p className="mt-4 leading-relaxed text-ink/80">{pillar.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-serif text-4xl font-medium">From the coaching work</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.coaching_clients.map((item) => (
            <blockquote key={item.attribution} className="border-t-2 border-gold pt-5">
              <p className="leading-relaxed">“{item.quote}”</p>
              <footer className="mt-4 font-sans text-sm text-taupe-deep">{item.attribution}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section id="work-with-steve" className="scroll-mt-24 border-t border-line bg-olive-deep text-cream">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="font-serif text-4xl font-medium md:text-5xl">Work with Steve</h2>
          <p className="mt-4 max-w-2xl text-lg text-cream/80">
            Start with a free 30-minute conversation. If we continue, the shape of the work follows
            what you actually need.
          </p>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {engagements.map((item) => (
              <li key={item.title} className="border border-white/15 p-6">
                <h3 className="font-serif text-3xl">{item.title}</h3>
                <p className="mt-3 text-cream/80">{item.copy}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <ButtonLink href="/contact" tone="gold">
              Book a free 30-min chat
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2">
        <div>
          <Kicker>InsightOut</Kicker>
          <h2 className="mt-3 font-serif text-4xl font-medium">From the inside out</h2>
          <p className="mt-4 leading-relaxed text-ink/80">
            In 2021 Steve co-founded From The InsightOut with a curriculum for organizations that
            want to change the leader, the leadership team, the infrastructure, and the marketplace
            presence — in that order. Building thriving organizations from the inside out.
          </p>
          <div className="mt-6">
            <ButtonLink href={site.related.insightOut} tone="ghost">
              Visit InsightOut
            </ButtonLink>
          </div>
        </div>
        <Image
          src="/images/intl/Screen-Shot-2023-08-28-at-8.26.44-PM.png"
          alt="Steve Chua standing outside a glass office building"
          width={1462}
          height={836}
          className="h-auto w-full object-cover"
        />
      </section>
    </>
  );
}
