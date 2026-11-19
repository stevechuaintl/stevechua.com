import Image from "next/image";
import Link from "next/link";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { PriceTag, StripeOrFallback } from "@/components/purchase";
import { ButtonLink, Kicker } from "@/components/ui";
import type { Product } from "@/lib/site";

export function ProductPage({
  product,
  path,
  image,
  imageAlt,
  imageWidth,
  imageHeight,
}: {
  product: Product;
  path: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
}) {
  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "Spiritual Resources", path: "/resources/spiritual" },
          { name: product.title, path },
        ])}
      />
      <article className="mx-auto grid max-w-6xl items-start gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
        {image && imageWidth && imageHeight && (
          <Image
            src={image}
            alt={imageAlt || ""}
            width={imageWidth}
            height={imageHeight}
            className="h-auto w-full object-cover"
          />
        )}
        <div>
          <Kicker>
            <Link href="/resources/spiritual" className="hover:underline">
              Spiritual resources
            </Link>
          </Kicker>
          <h1 className="mt-4 font-serif text-5xl leading-tight font-medium">{product.title}</h1>
          {product.description && (
            <p className="mt-6 text-lg leading-relaxed text-ink/80">{product.description}</p>
          )}
          <div className="mt-6">
            <PriceTag product={product} />
          </div>
          <div className="mt-8">
            <StripeOrFallback
              env={product.purchase?.env}
              label="Buy now"
              fallback={<ButtonLink href="/contact">Contact Steve</ButtonLink>}
            />
          </div>
        </div>
      </article>
    </>
  );
}
