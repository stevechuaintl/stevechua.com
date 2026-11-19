import Image from "next/image";
import type { Shot } from "@/lib/site";

export function Portrait({
  image,
  priority = false,
  sizes,
  className = "",
  position = "50% 25%",
}: {
  image: Shot;
  priority?: boolean;
  sizes: string;
  className?: string;
  position?: string;
}) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      priority={priority}
      sizes={sizes}
      className={`h-auto max-w-full object-cover ${className}`}
      style={{ maxWidth: image.width, objectPosition: position }}
    />
  );
}
