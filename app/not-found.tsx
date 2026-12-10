import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-24">
      <p className="font-sans text-xs tracking-[0.2em] text-olive uppercase">404</p>
      <h1 className="mt-4 font-serif text-6xl font-medium">This page is not available.</h1>
      <p className="mt-6 text-xl leading-relaxed text-ink/80">
        The address may have changed, or the essay is not published yet.
      </p>
      <div className="mt-8">
        <ButtonLink href="/">Back home</ButtonLink>
      </div>
    </section>
  );
}
