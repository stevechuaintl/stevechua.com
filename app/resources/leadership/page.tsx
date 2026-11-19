import { ResourceIndex } from "@/components/leadership-resources";
import { getCopy } from "@/lib/copy";
import { pageMeta } from "@/lib/seo";

const copy = getCopy();

export const metadata = pageMeta({
  title: "Leadership Resources",
  description: copy.resources.intro,
  path: "/resources/leadership",
});

export default function LeadershipResourcesPage() {
  return <ResourceIndex active="leadership" path="/resources/leadership" />;
}
