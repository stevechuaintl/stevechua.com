import Link from "next/link";

export function buttonClass(tone: "gold" | "ink" | "ghost" | "cream" = "gold"): string {
  const tones = {
    gold: "btn-shine btn-brand",
    ink: "btn-shine",
    ghost: "border border-ink/25 text-ink hover:border-ink",
    cream: "btn-shine btn-paper",
  };
  return `inline-flex min-h-11 items-center justify-center rounded-lg px-5 py-2.5 text-center font-sans text-sm font-semibold whitespace-nowrap ${tones[tone]}`;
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
    <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-gold">{children}</p>
  );
}
