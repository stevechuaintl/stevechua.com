import { ResourceIndex } from "@/components/leadership-resources";
import { getCopy } from "@/lib/copy";
import { pageMeta } from "@/lib/seo";

const copy = getCopy();

export const metadata = pageMeta({
  title: "Resources",
  description: copy.resources.intro,
  path: "/resources",
});

export default function ResourcesPage() {
  return <ResourceIndex active="leadership" path="/resources" />;
}
