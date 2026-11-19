import siteConfig from "@/content/data/site.config.json";
import personSchema from "@/content/data/person.schema.json";
import productsJson from "@/content/data/products.json";
import testimonialsJson from "@/content/data/testimonials.json";

export const site = siteConfig;
export const origin = siteConfig.canonicalOrigin;

export type Glass = "plain" | "stained";

export const personJsonLd = Object.fromEntries(
  Object.entries(personSchema).filter(([key]) => !key.startsWith("_")),
) as Omit<typeof personSchema, "_notes">;

export type Product = {
  id: string;
  glass?: string;
  category?: string;
  title: string;
  authors?: string[];
  narrator?: string;
  duration?: string;
  audibleAsin?: string;
  audibleUrl?: string;
  audibleReleaseDate?: string;
  amazonAsin?: string;
  url?: string;
  luluEbook?: string;
  published?: string;
  cover?: string;
  price?: number | null;
  compareAt?: number | null;
  description?: string;
  image?: string;
  youtube?: string;
  href?: string;
  billing?: string;
  purchase?: {
    type?: string;
    label?: string;
    buttons?: { label: string; href: string }[];
    buyDirect?: { enabled?: boolean };
  };
  currency?: string;
  status?: string;
  editions?: { lang: string; label: string; status: string }[];
};

export const products = productsJson as Product[];

export function productById(id: string): Product {
  const product = products.find((item) => item.id === id);
  if (!product) throw new Error(`Missing product: ${id}`);
  return product;
}

export const testimonials = testimonialsJson;

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${origin}${path.startsWith("/") ? path : `/${path}`}`;
}
