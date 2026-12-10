import { IdentityEncounter } from "@/components/identity-encounter";
import { getCopy } from "@/lib/copy";
import { pageMeta } from "@/lib/seo";

const copy = getCopy();

export const metadata = pageMeta({
  title: `${copy.identity.page.fields.h1 || "Identity Encounter"} · 中文`,
  description: copy.identity.chinese.fields["English line"] || copy.identity.page.fields.subtitle || "",
  path: "/resources/spiritual/identity-encounter/zh",
});

export default function IdentityEncounterChinesePage() {
  return <IdentityEncounter lang="zh" />;
}
