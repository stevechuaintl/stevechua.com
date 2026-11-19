import { NextResponse } from "next/server";
import { z } from "zod";

const buckets = new Map<string, { count: number; reset: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const MIN_MS = 3000;

const schema = z.object({
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(200),
  message: z.string().trim().max(4000),
  startedAt: z.coerce.number().finite(),
  turnstileToken: z.string().max(2048).optional(),
});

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

function urlCount(value: string): number {
  return value.match(/https?:\/\/|www\./gi)?.length ?? 0;
}

async function turnstileOk(token: string | undefined, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  const body = new URLSearchParams();
  body.set("secret", secret);
  body.set("response", token);
  if (ip && ip !== "local") body.set("remoteip", ip);
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!response.ok) return false;
  const data = (await response.json()) as { success?: boolean };
  return data.success === true;
}

export async function POST(request: Request) {
  const ip = (request.headers.get("x-forwarded-for") || "local").split(",")[0]?.trim() || "local";
  if (limited(ip)) {
    return NextResponse.json({ error: "Please wait a moment and try again." }, { status: 429 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });
  }

  if (String(form.get("fax_number") || "").trim()) {
    return NextResponse.json({ ok: true });
  }

  const parsed = schema.safeParse({
    firstName: form.get("firstName"),
    lastName: form.get("lastName"),
    email: form.get("email"),
    message: String(form.get("message") || ""),
    startedAt: form.get("startedAt"),
    turnstileToken: String(form.get("turnstileToken") || "") || undefined,
  });
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });
  }

  const data = parsed.data;
  if (Date.now() - data.startedAt < MIN_MS || data.startedAt > Date.now() + 60_000) {
    return NextResponse.json({ error: "Please take a moment and try again." }, { status: 400 });
  }
  if (urlCount(`${data.firstName} ${data.lastName} ${data.message}`) > 2) {
    return NextResponse.json({ error: "Please remove extra links and try again." }, { status: 400 });
  }
  if (!(await turnstileOk(data.turnstileToken, ip))) {
    return NextResponse.json({ error: "Please complete the check and try again." }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !to || !from) {
    console.info("contact accepted without mail transport", {
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      messageLength: data.message.length,
    });
    return NextResponse.json({ ok: true });
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: data.email,
      subject: `Contact from ${data.firstName} ${data.lastName}`.slice(0, 180),
      text: `First name: ${data.firstName}\nLast name: ${data.lastName}\nEmail: ${data.email}\n\n${data.message}`,
    }),
  });

  if (!response.ok) {
    console.error("contact mail failed", { status: response.status });
    return NextResponse.json({ error: "The message could not be sent. Please try again." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
