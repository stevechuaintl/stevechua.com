import { NextResponse } from "next/server";
import { site } from "@/lib/site";

const buckets = new Map<string, { count: number; reset: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;

function limited(ip: string): boolean {
  const now = Date.now();
  const current = buckets.get(ip);
  if (!current || current.reset < now) {
    buckets.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  current.count += 1;
  return current.count > LIMIT;
}

function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function friendly() {
  return NextResponse.json(
    {
      error: "The form is not connected yet. Please reach Steve on LinkedIn.",
      linkedin: site.social.linkedin,
    },
    { status: 503 },
  );
}

export async function POST(request: Request) {
  const ip = (request.headers.get("x-forwarded-for") || "local").split(",")[0]?.trim() || "local";
  if (limited(ip)) {
    return NextResponse.json({ error: "Please wait a moment and try again." }, { status: 429 });
  }

  const form = await request.formData();
  if (String(form.get("fax_number") || "").trim()) {
    return NextResponse.json({ ok: true });
  }

  const type = String(form.get("type") || "contact");
  const email = oneLine(String(form.get("email") || ""));
  const name = oneLine(String(form.get("name") || "")).slice(0, 200);
  const message = String(form.get("message") || "").trim().slice(0, 5000);

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
    return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  }
  if (type !== "newsletter" && message.length < 10) {
    return NextResponse.json({ error: "Please write a short message." }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !to || !from) return friendly();

  const subject =
    type === "newsletter" ? `Newsletter signup: ${email}` : `Contact from ${name || email}`;
  const text =
    type === "newsletter"
      ? `Newsletter signup\nEmail: ${email}`
      : `Name: ${name}\nEmail: ${email}\n\n${message}`;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: oneLine(subject).slice(0, 180),
      text,
    }),
  });

  if (!response.ok) return friendly();
  return NextResponse.json({ ok: true });
}
