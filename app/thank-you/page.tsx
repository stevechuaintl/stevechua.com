import { ButtonLink } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Thank you",
  description: "Thank you for your purchase from Steve Chua.",
  path: "/thank-you",
  noindex: true,
});

export default function ThankYouPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-24">
      <h1 className="font-serif text-6xl font-medium">Thank you.</h1>
      <p className="mt-6 text-xl leading-relaxed text-ink/80">
        If you completed a purchase, your receipt comes from the payment provider. Delivery details
        follow from there.
      </p>
      <div className="mt-8">
        <ButtonLink href="/">Back home</ButtonLink>
      </div>
    </section>
  );
}
