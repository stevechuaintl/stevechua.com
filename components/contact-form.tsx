"use client";

import { useEffect, useRef, useState } from "react";
import { buttonClass } from "@/components/ui";

type Status = "idle" | "sending" | "sent" | "error";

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
  siteKey,
}: {
  submitLabel: string;
  success: string;
  siteKey: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [startedAt] = useState(() => Date.now());
  const [token, setToken] = useState("");
  const widget = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);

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
    return <p className="text-lg">{success}</p>;
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <Honeypot />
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
        <span className="font-sans text-sm">Message</span>
        <textarea name="message" rows={5} className="border border-line bg-cream px-3 py-3" />
      </label>
      {siteKey ? <div ref={widget} /> : null}
      <button type="submit" disabled={status === "sending"} className={`${buttonClass("ink")} justify-self-start disabled:opacity-60`}>
        {status === "sending" ? "Sending…" : submitLabel}
      </button>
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
