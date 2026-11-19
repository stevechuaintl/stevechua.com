import Image from "next/image";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { WavelengthAssessment } from "@/components/wavelength";
import { Kicker } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Thinking Wavelength Assessment",
  description:
    "A free self-scoring assessment of how you relate to risk, change, variables, sequencing, and ambiguity. Concrete, transitional, or abstract.",
  path: "/resources/leadership/thinking-wavelength-assessment",
  image: "/images/intl/Screen-Shot-2024-10-09-at-8.01.11-PM.png",
});

export default function AssessmentPage() {
  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "Leadership Resources", path: "/resources/leadership" },
          {
            name: "Thinking Wavelength Assessment",
            path: "/resources/leadership/thinking-wavelength-assessment",
          },
        ])}
      />
      <header className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <Kicker>Leadership resources · Free</Kicker>
          <h1 className="mt-4 font-serif text-5xl font-medium md:text-6xl">
            The Thinking Wavelength
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/80">
            Score each statement from 1 to 10, then total the five numbers. The scale on sequencing
            runs the other way from the rest: a high score there marks a concrete thinker. Right
            people, right place, right time.
          </p>
        </div>
      </header>
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <WavelengthAssessment />
        </div>
        <figure className="lg:col-span-4">
          <Image
            src="/images/intl/Screen-Shot-2024-10-09-at-8.01.11-PM.png"
            alt="The original Thinking Wavelength Assessment graphic, with five scored statements and a key for concrete, transitional, and abstract thinkers."
            width={1132}
            height={1268}
            className="h-auto w-full border border-line"
          />
          <figcaption className="mt-3 font-sans text-xs text-taupe-deep">
            The original graphic. The table beside it is the same assessment, in text.
          </figcaption>
        </figure>
      </section>
    </>
  );
}
