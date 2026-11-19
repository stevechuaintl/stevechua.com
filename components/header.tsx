"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ContactLink } from "@/components/contact-provider";

type Item = { label: string; href: string };

export function Header({ nav, ctaLabel, eyebrow }: { nav: Item[]; ctaLabel: string; eyebrow: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4">
        <Link href="/" className="group block min-w-0">
          <span className="block font-serif text-2xl leading-none font-medium tracking-tight text-ink">
            Steve Chua
          </span>
          <span className="mt-1 block font-sans text-[10px] tracking-[0.16em] text-taupe-deep uppercase">
            {eyebrow}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`font-sans text-sm tracking-wide ${active ? "text-olive-deep" : "text-ink/80 hover:text-ink"}`}
              >
                {item.label}
              </Link>
            );
          })}
          <ContactLink className="px-4 py-2">{ctaLabel}</ContactLink>
        </nav>

        <button
          type="button"
          className="border border-ink/20 px-3 py-2 font-sans text-sm lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-line bg-paper px-5 py-4 lg:hidden" aria-label="Mobile">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block py-3 font-serif text-3xl">
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-3">
              <ContactLink onOpen={() => setOpen(false)}>{ctaLabel}</ContactLink>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
