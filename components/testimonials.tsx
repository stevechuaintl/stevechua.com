import { BulbQuote } from "@/components/bulb-quote";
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
    <section className="testimonials">
      <div className="mx-auto max-w-6xl px-1 py-8">
        <div className={single ? "mx-auto max-w-xl" : "grid items-start gap-2 md:grid-cols-3"}>
          {quotes.map((item) => (
            <BulbQuote key={item.attribution} attribution={item.attribution}>
              “{item.quote}”
            </BulbQuote>
          ))}
        </div>
        <p className={`quote-note max-w-3xl text-sm leading-relaxed ${single ? "mx-auto mt-6 text-center" : "mt-8"}`}>{note}</p>
        {button ? (
          <div className={`mt-8 ${single ? "text-center" : ""}`}>
            <ContactLink tone="ink" inquiryType={inquiryType}>
              {button}
            </ContactLink>
          </div>
        ) : null}
      </div>
    </section>
  );
}
