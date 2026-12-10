import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET() {
  const emailConfigured = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL);
  return NextResponse.json(
    { emailConfigured },
    { headers: { "Cache-Control": "no-store" } },
  );
}
