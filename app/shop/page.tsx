import { ResourceIndex } from "@/components/leadership-resources";
import { getCopy } from "@/lib/copy";
import { pageMeta } from "@/lib/seo";

const copy = getCopy();

export const metadata = pageMeta({
  title: "Shop",
  description: copy.resources.intro,
  path: "/shop",
});

export default function ShopPage() {
  return <ResourceIndex active="leadership" path="/shop" />;
}
