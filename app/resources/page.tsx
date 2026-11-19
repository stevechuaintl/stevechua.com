import { LeadershipResources } from "@/components/leadership-resources";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Resources",
  description:
    "Leadership and spiritual resources from Steve Chua, including the Thinking Wavelength Assessment, the podcast, and Free To Be Me.",
  path: "/resources",
});

export default function ResourcesPage() {
  return <LeadershipResources canonicalPath="/resources" />;
}
