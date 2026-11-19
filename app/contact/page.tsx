import { ContactForm, NewsletterForm } from "@/components/forms";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { Kicker } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact",
  description: "Book a free 30-minute conversation with Steve Chua, or join the note list.",
  path: "/contact",
});

const socials = [
  ["LinkedIn", site.social.linkedin],
  ["Instagram", site.social.instagram],
  ["YouTube", site.social.youtube],
  ["Facebook", site.social.facebook],
] as const;

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <header className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <Kicker>Contact</Kicker>
          <h1 className="mt-4 max-w-3xl font-serif text-5xl font-medium md:text-7xl">
            If you know your value, you add value.
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink/80">
            A question, a coaching conversation, or a note. The first half hour is free.
          </p>
        </div>
      </header>
      <section className="mx-auto grid max-w-6xl gap-16 px-5 py-16 md:grid-cols-2">
        <div>
          <h2 className="font-serif text-3xl font-medium">Write to Steve</h2>
          <div className="relative mt-6">
            <ContactForm />
          </div>
        </div>
        <div className="flex flex-col gap-12">
          <div>
            <h2 className="font-serif text-3xl font-medium">The note list</h2>
            <p className="mt-3 leading-relaxed text-ink/75">
              New essays, and the occasional note from the coaching work.
            </p>
            <div className="relative mt-6">
              <NewsletterForm />
            </div>
          </div>
          <div>
            <h2 className="font-serif text-3xl font-medium">Elsewhere</h2>
            <ul className="mt-4 space-y-2">
              {socials.map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="text-olive-deep underline-offset-4 hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
