import { ResourceIndex } from "@/components/leadership-resources";
import { getCopy } from "@/lib/copy";
import { pageMeta } from "@/lib/seo";

const copy = getCopy();

export const metadata = pageMeta({
  title: "Spiritual Resources",
  description: copy.resources.intro,
  path: "/resources/spiritual",
  image: "/images/book/free-to-be-me-audiobook-cover.jpg",
});

export default function SpiritualResourcesPage() {
  return <ResourceIndex active="spiritual" path="/resources/spiritual" />;
}
