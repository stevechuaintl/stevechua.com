"use client";

import { useEffect, useRef, useState } from "react";
import { buttonClass } from "@/components/ui";

type Status = "idle" | "sending" | "sent" | "error";

type Inquiry = { value: string; label: string };

declare global {
  interface Window {
    turnstile?: {
      render: (element: HTMLElement, options: { sitekey: string; callback?: (token: string) => void }) => string;
      remove?: (id: string) => void;
    };
  }
}

export function ContactForm({
  submitLabel,
  success,
  successFallback,
  siteKey,
  inquiryTypes,
  defaultInquiry,
  languageNote,
  emailConfigured,
  directEmail,
  inquiryTypeRequired = false,
}: {
  submitLabel: string;
  success: string;
  successFallback: string;
  siteKey: string;
  inquiryTypes: Inquiry[];
  defaultInquiry?: string;
  languageNote: string;
  emailConfigured: boolean;
  directEmail: string;
  inquiryTypeRequired?: boolean;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [startedAt] = useState(() => Date.now());
  const [token, setToken] = useState("");
  const [configured, setConfigured] = useState(emailConfigured);
  const [inquiry, setInquiry] = useState(inquiryTypes.some((item) => item.value === defaultInquiry) ? defaultInquiry ?? "" : "");
  const widget = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/contact/status", { cache: "no-store" })
      .then((response) => response.json())
      .then((data: { emailConfigured?: boolean }) => {
        if (!cancelled && typeof data.emailConfigured === "boolean") setConfigured(data.emailConfigured);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!siteKey || !widget.current) return;
    let cancelled = false;

    const render = () => {
      if (cancelled || !widget.current || !window.turnstile || widgetId.current) return;
      widgetId.current = window.turnstile.render(widget.current, {
        sitekey: siteKey,
        callback: (value) => setToken(value),
      });
    };

    if (window.turnstile) {
      render();
    } else {
      const existing = document.querySelector<HTMLScriptElement>("script[data-turnstile]");
      if (existing) {
        existing.addEventListener("load", render);
      } else {
        const script = document.createElement("script");
        script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        script.dataset.turnstile = "true";
        script.onload = render;
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      if (widgetId.current && window.turnstile?.remove) {
        window.turnstile.remove(widgetId.current);
        widgetId.current = null;
      }
    };
  }, [siteKey]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    const form = new FormData(event.currentTarget);
    form.set("startedAt", String(startedAt));
    form.set("page", `${window.location.pathname}${window.location.search}`);
    if (token) form.set("turnstileToken", token);
    const response = await fetch("/api/contact", { method: "POST", body: form });
    const data = (await response.json()) as { error?: string; message?: string };
    if (!response.ok) {
      setStatus("error");
      setError(data.error || "Something went wrong. Please try again.");
      return;
    }
    setStatus("sent");
  }

  if (status === "sent") {
    if (!configured) {
      return <FallbackSuccess template={successFallback} email={directEmail} inquiryLabel={labelFor(inquiryTypes, inquiry)} />;
    }
    return <p className="text-lg">{success}</p>;
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <Honeypot />
      {!configured ? <DirectEmail email={directEmail} inquiryLabel={labelFor(inquiryTypes, inquiry)} /> : null}
      <label className="grid gap-2">
        <span className="font-sans text-sm">First name</span>
        <input name="firstName" required autoComplete="given-name" className="border border-line bg-cream px-3 py-3" />
      </label>
      <label className="grid gap-2">
        <span className="font-sans text-sm">Last name</span>
        <input name="lastName" required autoComplete="family-name" className="border border-line bg-cream px-3 py-3" />
      </label>
      <label className="grid gap-2">
        <span className="font-sans text-sm">Email</span>
        <input name="email" type="email" required autoComplete="email" className="border border-line bg-cream px-3 py-3" />
      </label>
      <label className="grid gap-2">
        <span className="font-sans text-sm">Inquiry type</span>
        <select
          name="inquiryType"
          required={inquiryTypeRequired}
          value={inquiry}
          onChange={(event) => setInquiry(event.target.value)}
          className="border border-line bg-cream px-3 py-3"
        >
          <option value="" disabled={inquiryTypeRequired}>
            Select one
          </option>
          {inquiryTypes.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-2">
        <span className="font-sans text-sm">Message</span>
        <textarea name="message" rows={5} className="border border-line bg-cream px-3 py-3" />
      </label>
      {siteKey ? <div ref={widget} /> : null}
      <button type="submit" disabled={status === "sending"} className={`${buttonClass("ink")} justify-self-start disabled:opacity-60`}>
        {status === "sending" ? "Sending…" : submitLabel}
      </button>
      <p className="text-sm text-ink/70">{languageNote}</p>
      {status === "error" ? (
        <p className="text-sm" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );
}

function Honeypot() {
  return (
    <div className="absolute -left-[9999px] h-0 overflow-hidden" aria-hidden="true">
      <label htmlFor="fax_number">Fax</label>
      <input id="fax_number" name="fax_number" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

function labelFor(types: Inquiry[], value: string): string | undefined {
  return types.find((item) => item.value === value)?.label;
}

function mailtoHref(email: string, inquiryLabel?: string): string {
  const subject = inquiryLabel ? `Website inquiry: ${inquiryLabel}` : "Website inquiry";
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

function FallbackSuccess({
  template,
  email,
  inquiryLabel,
}: {
  template: string;
  email: string;
  inquiryLabel?: string;
}) {
  const plain = template.replace(/\[[^\]]+\]\([^)]+\)/g, email);
  const index = plain.indexOf(email);
  if (index === -1) return <p className="text-lg">{plain}</p>;
  return (
    <p className="text-lg">
      {plain.slice(0, index)}
      <a className="text-olive-deep underline underline-offset-4" href={mailtoHref(email, inquiryLabel)}>
        {email}
      </a>
      {plain.slice(index + email.length)}
    </p>
  );
}

function DirectEmail({ email, inquiryLabel }: { email: string; inquiryLabel?: string }) {
  return (
    <p className="text-sm leading-relaxed">
      Prefer email? Write to Steve directly at{" "}
      <a className="text-olive-deep underline underline-offset-4" href={mailtoHref(email, inquiryLabel)}>
        {email}
      </a>
    </p>
  );
}
