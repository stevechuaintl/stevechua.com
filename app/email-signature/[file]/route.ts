// Serves the static PNG images used in Steve Chua's HTML email signature at
// /email-signature/<file>.png. The images are stored as base64 text modules in
// lib/email-signature/ so they can be committed through text-only tooling.
import handwritten from "@/lib/email-signature/steve-handwritten";
import handwrittenAngled from "@/lib/email-signature/steve-handwritten-angled";
import portrait from "@/lib/email-signature/steve-portrait";
import logo from "@/lib/email-signature/sci-logo";

const images: Record<string, string> = {
  "steve-handwritten.png": handwritten,
  "steve-handwritten-angled.png": handwrittenAngled,
  "steve-portrait.png": portrait,
  "sci-logo.png": logo,
};

export const dynamic = "force-static";

export function generateStaticParams() {
  return Object.keys(images).map((file) => ({ file }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const b64 = images[file];
  if (!b64) return new Response("Not found", { status: 404 });
  const bytes = Buffer.from(b64, "base64");
  return new Response(new Uint8Array(bytes), {
    status: 200,
    headers: {
      "Content-Type": "image/png",
      "Content-Length": String(bytes.length),
      "Cache-Control": "public, max-age=86400, s-maxage=31536000",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
