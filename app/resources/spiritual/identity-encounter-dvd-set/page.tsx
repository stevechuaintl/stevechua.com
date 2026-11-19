import { ProductPage } from "@/components/product-page";
import { pageMeta } from "@/lib/seo";
import { productById } from "@/lib/site";

const product = productById("identity-encounter-dvd-set");

export const metadata = pageMeta({
  title: "Identity Encounter DVD Set",
  description: "The Identity Encounter DVD set from Steve Chua.",
  path: "/resources/spiritual/identity-encounter-dvd-set",
  image: product.image,
});

export default function DvdPage() {
  return (
    <ProductPage
      product={product}
      path="/resources/spiritual/identity-encounter-dvd-set"
      image={product.image}
      imageAlt="Illustration of compact discs and a paper sleeve"
      imageWidth={960}
      imageHeight={659}
    />
  );
}
