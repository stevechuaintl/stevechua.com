import { ContactLink } from "@/components/contact-provider";
import type { Quote } from "@/lib/copy";

export function Testimonials({
  quotes,
  note,
  button,
  inquiryType,
}: {
  quotes: Quote[];
  note: string;
  button?: string;
  inquiryType?: string;
}) {
  if (quotes.length === 0) return null;
  const single = quotes.length === 1;

  return (
    <section className="border-y border-line bg-olive-deep text-cream">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <div className={single ? "mx-auto max-w-3xl text-center" : "grid gap-10 md:grid-cols-3"}>
          {quotes.map((item) => (
            <blockquote key={item.attribution}>
              <p className="font-serif text-2xl leading-snug md:text-3xl">“{item.quote}”</p>
              <footer className="mt-5 font-sans text-sm tracking-wide text-gold">{item.attribution}</footer>
            </blockquote>
          ))}
        </div>
        <p className={`max-w-3xl text-sm leading-relaxed text-cream/70 ${single ? "mx-auto mt-10" : "mt-12"}`}>{note}</p>
        {button ? (
          <div className={`mt-8 ${single ? "text-center" : ""}`}>
            <ContactLink tone="gold" inquiryType={inquiryType}>
              {button}
            </ContactLink>
          </div>
        ) : null}
      </div>
    </section>
  );
}
