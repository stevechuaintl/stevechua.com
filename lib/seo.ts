import type { Metadata } from "next";
import { allowIndexing } from "@/lib/indexing";

export function pageMeta({
  title,
  description,
  path,
  image = "/images/steve-headshot.jpg",
  noindex = false,
  type = "website",
  absolute = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  noindex?: boolean;
  type?: "website" | "article";
  absolute?: boolean;
}): Metadata {
  const index = allowIndexing() && !noindex;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    robots: index ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      title,
      description,
      url: path,
      type,
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
