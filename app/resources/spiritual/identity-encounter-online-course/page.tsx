import { ProductPage } from "@/components/product-page";
import { pageMeta } from "@/lib/seo";
import { productById } from "@/lib/site";

const product = productById("identity-encounter-online-course");

export const metadata = pageMeta({
  title: "Identity Encounter Online Course",
  description: product.description || "The Identity Encounter online course by Steve Chua.",
  path: "/resources/spiritual/identity-encounter-online-course",
  image: "/images/net/vecteezy_youtube-video-frame-template-vector-set-isolated-youtube_13734338-Converted-03.png",
});

export default function CoursePage() {
  return (
    <ProductPage
      product={product}
      path="/resources/spiritual/identity-encounter-online-course"
      image="/images/net/vecteezy_youtube-video-frame-template-vector-set-isolated-youtube_13734338-Converted-03.png"
      imageAlt="Illustration of a video frame"
      imageWidth={2500}
      imageHeight={2926}
    />
  );
}
