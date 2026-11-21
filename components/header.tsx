"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ContactLink } from "@/components/contact-provider";

type NavLink = { label: string; href: string; children?: { label: string; href: string }[] };

const COACHING = "one-on-one-coaching";

export function Header({ nav, ctaLabel, eyebrow }: { nav: NavLink[]; ctaLabel: string; eyebrow: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const mobile = nav.flatMap((item) => {
    if (!item.children?.length) return [item];
    return [
      { label: item.label, href: item.href },
      ...item.children.filter((child) => child.href !== item.href),
    ];
  });

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4">
        <Link href="/" className="group flex min-w-0 items-center gap-3">
          <Image
            src="/images/brand/tree-mark.png"
            alt=""
            width={1180}
            height={840}
            className="h-11 w-auto"
            priority
          />
          <span className="block min-w-0">
            <span translate="no" className="block font-serif text-2xl leading-none font-medium tracking-tight text-ink">
              Steve Chua
            </span>
            <span className="mt-1 hidden font-sans text-[10px] tracking-[0.16em] text-taupe-deep uppercase sm:block">
              {eyebrow}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {nav.map((item) =>
            item.children?.length ? (
              <NavDropdown key={item.label} item={item} pathname={pathname} />
            ) : (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href || pathname.startsWith(`${item.href}/`) ? "page" : undefined}
                className={`font-sans text-sm tracking-wide underline-offset-4 ${
                  pathname === item.href || pathname.startsWith(`${item.href}/`)
                    ? "text-ink underline decoration-gold decoration-2"
                    : "text-ink/80 hover:text-ink hover:underline hover:decoration-gold"
                }`}
              >
                {item.label}
              </Link>
            ),
          )}
          <ContactLink inquiryType={COACHING} className="px-4 py-2">
            {ctaLabel}
          </ContactLink>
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
            {mobile.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block py-3 font-serif text-3xl">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="block py-3 font-serif text-3xl">
                Contact
              </Link>
            </li>
            <li className="pt-3">
              <ContactLink inquiryType={COACHING} onOpen={() => setOpen(false)}>
                {ctaLabel}
              </ContactLink>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

function NavDropdown({ item, pathname }: { item: NavLink; pathname: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const childActive = item.children?.some((child) => pathname === child.href || pathname.startsWith(`${child.href}/`));

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    function onPointer(event: MouseEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        root.current?.querySelector("button")?.focus();
      }
    }
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        className={`font-sans text-sm tracking-wide underline-offset-4 ${childActive ? "text-ink underline decoration-gold decoration-2" : "text-ink/80 hover:text-ink hover:underline hover:decoration-gold"}`}
        aria-expanded={open}
        aria-controls={panelId}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key !== "ArrowDown") return;
          event.preventDefault();
          setOpen(true);
          window.requestAnimationFrame(() => {
            root.current?.querySelector<HTMLElement>('[role="menu"] a')?.focus();
          });
        }}
      >
        {item.label}
        <span aria-hidden="true"> ▾</span>
      </button>
      {open ? (
        <div id={panelId} role="menu" className="absolute top-full left-0 z-50 mt-3 min-w-48 border border-line bg-paper py-2 shadow-lg">
          {item.children?.map((child) => (
            <Link
              key={child.href}
              href={child.href}
              role="menuitem"
              className="block px-4 py-2 font-sans text-sm text-ink hover:bg-cream"
              onClick={() => setOpen(false)}
            >
              {child.label}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
