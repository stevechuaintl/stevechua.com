const PAYMENT_ENVS = new Set([
  "NEXT_PUBLIC_STRIPE_AUDIOBOOK_LINK",
  "NEXT_PUBLIC_STRIPE_COURSE_LINK",
  "NEXT_PUBLIC_STRIPE_DVD_LINK",
  "NEXT_PUBLIC_STRIPE_WORKBOOK_LINK",
  "NEXT_PUBLIC_STRIPE_DONATION_LINK",
]);

/** Returns a real http(s) URL from a named public env var, or null. Never invents a link. */
export function publicLink(name: string | undefined): string | null {
  if (!name || !PAYMENT_ENVS.has(name)) return null;
  const value = process.env[name]?.trim();
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}
