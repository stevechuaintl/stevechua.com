"use client";

import { createContext, useContext, useEffect, useId, useRef, useState } from "react";
import { ContactForm } from "@/components/contact-form";
import { buttonClass } from "@/components/ui";

type ContactContextValue = { open: () => void };

const ContactContext = createContext<ContactContextValue>({ open: () => {} });

export function useContact(): ContactContextValue {
  return useContext(ContactContext);
}

export function ContactLink({
  children,
  tone = "gold",
  className = "",
  onOpen,
}: {
  children: React.ReactNode;
  tone?: "gold" | "ink" | "ghost" | "cream";
  className?: string;
  onOpen?: () => void;
}) {
  const { open } = useContact();
  return (
    <a
      href="/contact"
      className={`${buttonClass(tone)} ${className}`}
      aria-haspopup="dialog"
      onClick={(event) => {
        event.preventDefault();
        onOpen?.();
        open();
      }}
    >
      {children}
    </a>
  );
}

export function ContactButton(props: {
  children: React.ReactNode;
  tone?: "gold" | "ink" | "ghost" | "cream";
  className?: string;
}) {
  return <ContactLink {...props} />;
}

export function ContactProvider({
  label,
  success,
  submitLabel,
  siteKey,
  children,
}: {
  label: string;
  success: string;
  submitLabel: string;
  siteKey: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const dialog = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  function show() {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setOpen(true);
  }

  function hide() {
    setOpen(false);
    opener.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    const node = dialog.current;
    if (!node) return;
    const focusable = () =>
      [...node.querySelectorAll<HTMLElement>('a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"])')].filter(
        (element) => !element.hasAttribute("disabled"),
      );
    const frame = window.requestAnimationFrame(() => focusable()[0]?.focus());

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        hide();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <ContactContext.Provider value={{ open: show }}>
      {children}
      {open ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-4 sm:items-center">
          <button type="button" className="absolute inset-0 cursor-default" aria-label="Close" onClick={hide} />
          <div
            ref={dialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto bg-paper p-6 shadow-xl"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id={titleId} className="font-serif text-4xl font-medium">
                {label}
              </h2>
              <button type="button" className="font-sans text-sm" onClick={hide}>
                Close
              </button>
            </div>
            <div className="relative mt-6">
              <ContactForm submitLabel={submitLabel} success={success} siteKey={siteKey} />
            </div>
          </div>
        </div>
      ) : null}
    </ContactContext.Provider>
  );
}
