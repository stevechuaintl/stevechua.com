import { formatUsd, publicLink } from "@/lib/commerce";
import type { Product } from "@/lib/site";
import { ButtonLink } from "@/components/ui";

export function PriceTag({ product }: { product: Product }) {
  if (product.price == null) return null;
  if (product.price === 0) {
    return <p className="font-sans text-sm tracking-wide text-olive-deep uppercase">Free</p>;
  }
  return (
    <p className="font-sans text-lg text-ink">
      {product.compareAt != null && product.compareAt > product.price && (
        <span className="mr-3 text-taupe-deep line-through">{formatUsd(product.compareAt)}</span>
      )}
      <span className="font-medium">{formatUsd(product.price)}</span>
      {product.billing === "monthly" ? <span className="text-sm text-ink/70"> each month</span> : null}
    </p>
  );
}

export function StripeOrFallback({
  env,
  label,
  fallback,
}: {
  env?: string;
  label: string;
  fallback: React.ReactNode;
}) {
  const href = publicLink(env);
  if (!href) return <>{fallback}</>;
  return <ButtonLink href={href}>{label}</ButtonLink>;
}
