import { IdentityEncounter } from "@/components/identity-encounter";
import { getCopy } from "@/lib/copy";
import { pageMeta } from "@/lib/seo";

const copy = getCopy();

export const metadata = pageMeta({
  title: copy.identity.page.fields.h1 || "Identity Encounter",
  description: copy.identity.english.paragraphs[0] || copy.identity.page.fields.subtitle || "",
  path: "/resources/spiritual/identity-encounter",
});

export default async function IdentityEncounterPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const params = await searchParams;
  return <IdentityEncounter lang={params.lang === "zh" ? "zh" : "en"} />;
}
