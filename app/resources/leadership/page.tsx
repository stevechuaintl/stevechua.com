import { LeadershipResources } from "@/components/leadership-resources";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Leadership Resources",
  description:
    "Leadership resources from Steve Chua: the Thinking Wavelength Assessment, the podcast, and the YouTube channel.",
  path: "/resources/leadership",
});

export default function LeadershipResourcesPage() {
  return <LeadershipResources canonicalPath="/resources/leadership" />;
}
