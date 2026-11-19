"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [linkedin, setLinkedin] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    const response = await fetch("/api/contact", {
      method: "POST",
      body: new FormData(event.currentTarget),
    });
    const data = (await response.json()) as { error?: string; linkedin?: string };
    if (!response.ok) {
      setStatus("error");
      setError(data.error || "Something went wrong. Please try again.");
      setLinkedin(data.linkedin || null);
      return;
    }
    setStatus("sent");
  }

  if (status === "sent") {
    return <p className="text-lg">Thank you. Your message has been received.</p>;
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5" noValidate>
      <input type="hidden" name="type" value="contact" />
      <Honeypot />
      <Field label="Name" name="name" autoComplete="name" required />
      <Field label="Email" name="email" type="email" autoComplete="email" required />
      <label className="grid gap-2">
        <span className="font-sans text-sm">Message</span>
        <textarea
          name="message"
          required
          minLength={10}
          rows={6}
          className="border border-line bg-cream px-3 py-3 text-base"
        />
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="justify-self-start bg-ink px-5 py-3 font-sans text-sm font-medium text-cream disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "error" && (
        <p className="text-sm leading-relaxed" role="alert">
          {error}{" "}
          {linkedin && (
            <a className="underline" href={linkedin}>
              LinkedIn
            </a>
          )}
        </p>
      )}
    </form>
  );
}

export function NewsletterForm({ tone = "paper" }: { tone?: "paper" | "ink" }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [linkedin, setLinkedin] = useState<string | null>(null);
  const ink = tone === "ink";

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    const response = await fetch("/api/contact", {
      method: "POST",
      body: new FormData(event.currentTarget),
    });
    const data = (await response.json()) as { error?: string; linkedin?: string };
    if (!response.ok) {
      setStatus("error");
      setError(data.error || "The list is not open yet.");
      setLinkedin(data.linkedin || null);
      return;
    }
    setStatus("sent");
  }

  if (status === "sent") {
    return <p className={ink ? "text-cream" : ""}>Thank you. You are on the list.</p>;
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <input type="hidden" name="type" value="newsletter" />
      <Honeypot />
      <label className="grid gap-2">
        <span className={`font-sans text-sm ${ink ? "text-cream/80" : ""}`}>Email</span>
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          className="border border-line bg-cream px-3 py-3 text-ink"
        />
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className={`justify-self-start px-5 py-3 font-sans text-sm font-medium disabled:opacity-60 ${ink ? "bg-gold text-ink" : "bg-ink text-cream"}`}
      >
        {status === "sending" ? "Joining…" : "Join the list"}
      </button>
      {status === "error" && (
        <p className={`text-sm ${ink ? "text-cream/80" : ""}`} role="alert">
          {error}{" "}
          {linkedin && (
            <a className="underline" href={linkedin}>
              LinkedIn
            </a>
          )}
        </p>
      )}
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

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <label className="grid gap-2">
      <span className="font-sans text-sm">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="border border-line bg-cream px-3 py-3 text-base"
      />
    </label>
  );
}
