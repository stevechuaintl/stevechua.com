import Link from "next/link";
import { getCopy } from "@/lib/copy";
import { site } from "@/lib/site";

const socials = [
  ["LinkedIn", site.social.linkedin],
  ["YouTube", site.social.youtube],
  ["Instagram", site.social.instagram],
  ["Facebook", site.social.facebook],
] as const;

export function Footer() {
  const copy = getCopy();
  const links = site.nav.flatMap((item) =>
    item.href === "/contact" ? [{ label: "Faith & Ministry", href: "/faith" }, item] : [item],
  );

  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-serif text-4xl leading-none">Steve Chua</p>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-cream/80">{copy.sitewide.title}</p>
          <p className="mt-3 max-w-sm leading-relaxed text-cream/65">{copy.sitewide.tagline}</p>
        </div>
        <div className="md:col-span-3">
          <p className="font-sans text-xs tracking-[0.18em] text-gold uppercase">Explore</p>
          <ul className="mt-4 space-y-2">
            {links.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-cream/85 hover:text-cream">
                  {item.label}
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
          © {new Date().getFullYear()} Steve Chua. Claremont, California.
        </p>
      </div>
    </footer>
  );
}
