import { ContactForm } from "@/components/contact-form";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { Portrait } from "@/components/portrait";
import { getCopy } from "@/lib/copy";
import { pageMeta } from "@/lib/seo";
import { inquiryByValue, inquiryTypes, shotByPath, site } from "@/lib/site";

const copy = getCopy();

export const metadata = pageMeta({
  title: "Contact",
  description: copy.contact.body,
  path: "/contact",
});

const socials = [
  ["LinkedIn", site.social.linkedin],
  ["Instagram", site.social.instagram],
  ["YouTube", site.social.youtube],
  ["Facebook", site.social.facebook],
] as const;

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const params = await searchParams;
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
  const emailConfigured = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL);
  const selected = inquiryByValue(params.type)?.value;
  const alt = shotByPath("/images/steve-alt-2.jpg");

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
          <h1 className="max-w-3xl font-serif text-5xl font-medium md:text-7xl">{copy.contact.title}</h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink/80">{copy.contact.body}</p>
        </div>
      </header>
      <section className="mx-auto grid max-w-6xl gap-16 px-5 py-16 md:grid-cols-2">
        <div className="relative">
          <ContactForm
            submitLabel={copy.contact.submit}
            success={copy.contact.success}
            successFallback={copy.contact.successFallback}
            siteKey={siteKey}
            inquiryTypes={inquiryTypes}
            defaultInquiry={selected}
            languageNote={site.languages.note}
            emailConfigured={emailConfigured}
            directEmail={site.contact.directEmail}
            inquiryTypeRequired={site.contact.inquiryTypeRequired}
          />
        </div>
        <div>
          <Portrait image={alt} sizes="(min-width: 768px) 360px, 100vw" className="mb-8 aspect-[4/5] w-full max-w-sm" />
          <p className="font-serif text-3xl leading-snug">{copy.contact.closing}</p>
          <ul className="mt-8 space-y-2">
            {socials.map(([label, href]) => (
              <li key={label}>
                <a href={href} className="text-olive-deep underline-offset-4 hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
