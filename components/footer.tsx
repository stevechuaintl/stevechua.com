import Link from "next/link";
import { LanguageSwitcher } from "@/components/language-switcher";
import { PuzzleIcon, puzzleToneFor } from "@/components/puzzle-icon";
import { getCopy } from "@/lib/copy";
import { site } from "@/lib/site";

const socials = [
  ["LinkedIn", site.social.linkedin],
  ["YouTube", site.social.youtube],
  ["Instagram", site.social.instagram],
  ["Facebook", site.social.facebook],
] as const;

const footerOrder = [
  "/coaching",
  "/speaking",
  "/about",
  "/media",
  "/podcast",
  "/blog",
  "/resources",
  "/faith",
  "/contact",
];

export function Footer() {
  const copy = getCopy();
  const labeled = new Map<string, string>();
  for (const item of site.nav) {
    labeled.set(item.href, item.label);
    for (const child of item.children ?? []) labeled.set(child.href, child.href === "/about" ? "About" : child.label);
  }
  for (const item of site.footerLinks) labeled.set(item.href, item.label);
  labeled.set("/coaching", "Coaching");
  labeled.set("/about", "About");
  labeled.set("/blog", "Blog");
  labeled.set("/faith", "Faith & Ministry");

  return (
    <footer className="relative z-10 bg-ink text-cream">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <picture>
            <source srcSet="/images/brand/sci-logo-white-header-400.webp" type="image/webp" />
            <img
              src="/images/brand/sci-logo-white-header-400.png"
              alt="Steve Chua International"
              width={400}
              height={235}
              className="h-auto w-[8.25rem] max-w-full"
            />
          </picture>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-cream/80">{copy.sitewide.title}</p>
          <p className="mt-3 max-w-sm leading-relaxed text-cream/65">{copy.sitewide.tagline}</p>
          <LanguageSwitcher
            enabled={site.languages.enabled}
            locales={site.languages.locales}
            note={copy.sitewide.translationNote}
          />
        </div>
        <div className="md:col-span-3">
          <p className="font-sans text-xs tracking-[0.18em] text-gold uppercase">Explore</p>
          <ul className="mt-4 space-y-2">
            {footerOrder.map((href) => (
              <li key={href}>
                <Link href={href} className="inline-flex items-center gap-2 text-cream/85 hover:text-cream">
                  <PuzzleIcon tone={puzzleToneFor(href)} className="h-4 w-4 shrink-0" />
                  {labeled.get(href) ?? href}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="font-sans text-xs tracking-[0.18em] text-gold uppercase">Social</p>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
            {socials.map(([label, href]) => (
              <li key={label}>
                <a href={href} className="font-sans text-sm text-cream/70 underline-offset-4 hover:text-cream hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-5 py-5 font-sans text-xs text-cream/50">
          © {new Date().getFullYear()} <span translate="no">Steve Chua</span>. Claremont, California.
        </p>
      </div>
    </footer>
  );
}
