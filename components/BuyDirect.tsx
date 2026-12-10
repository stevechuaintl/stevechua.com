import { productById } from "@/lib/site";

/** Hidden until products.json sets purchase.buyDirect.enabled. No Stripe. */
export function BuyDirect() {
  const direct = productById("free-to-be-me-audiobook").purchase?.buyDirect;
  if (!direct?.enabled) return null;
  return null;
}
