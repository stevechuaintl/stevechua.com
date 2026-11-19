import type { MetadataRoute } from "next";
import { allowIndexing } from "@/lib/indexing";
import { origin } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (!allowIndexing()) {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${origin}/sitemap.xml`,
  };
}
