import { ProductPage } from "@/components/product-page";
import { pageMeta } from "@/lib/seo";
import { productById } from "@/lib/site";

const product = productById("identity-encounter-workbook");

export const metadata = pageMeta({
  title: "Identity Encounter Workbook",
  description: "The Identity Encounter workbook from Steve Chua.",
  path: "/resources/spiritual/identity-encounter-workbook",
  image: product.image,
});

export default function WorkbookPage() {
  return (
    <ProductPage
      product={product}
      path="/resources/spiritual/identity-encounter-workbook"
      image={product.image}
      imageAlt="Illustration of a folded brochure"
      imageWidth={960}
      imageHeight={1183}
    />
  );
}
