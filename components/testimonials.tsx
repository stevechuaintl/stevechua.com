import { ContactLink } from "@/components/contact-provider";
import type { Quote } from "@/lib/copy";

export function Testimonials({
  quotes,
  note,
  button,
}: {
  quotes: Quote[];
  note: string;
  button?: string;
}) {
  return (
    <section className="border-y border-line bg-olive-deep text-cream">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-10 md:grid-cols-3">
          {quotes.map((item) => (
            <blockquote key={item.attribution}>
              <p className="font-serif text-2xl leading-snug">“{item.quote}”</p>
              <footer className="mt-5 font-sans text-sm tracking-wide text-gold">{item.attribution}</footer>
            </blockquote>
          ))}
        </div>
        <p className="mt-12 max-w-3xl text-sm leading-relaxed text-cream/70">{note}</p>
        {button ? (
          <div className="mt-8">
            <ContactLink tone="gold">{button}</ContactLink>
          </div>
        ) : null}
      </div>
    </section>
  );
}
