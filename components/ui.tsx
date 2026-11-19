import Link from "next/link";

export function buttonClass(tone: "gold" | "ink" | "ghost" | "cream" = "gold"): string {
  const tones = {
    gold: "bg-gold text-ink hover:bg-[#e8b64a]",
    ink: "bg-ink text-cream hover:bg-olive-deep",
    ghost: "border border-ink/25 text-ink hover:border-ink",
    cream: "bg-cream text-ink hover:bg-white",
  };
  return `inline-flex items-center justify-center px-5 py-3 text-center font-sans text-sm font-medium tracking-wide transition ${tones[tone]}`;
}

export function ButtonLink({
  href,
  children,
  tone = "gold",
}: {
  href: string;
  children: React.ReactNode;
  tone?: "gold" | "ink" | "ghost" | "cream";
}) {
  const className = buttonClass(tone);
  if (href.startsWith("http")) {
    return (
      <a className={className} href={href} rel="noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link className={className} href={href}>
      {children}
    </Link>
  );
}

export function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-olive">{children}</p>
  );
}
