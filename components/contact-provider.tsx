"use client";

import { createContext, useContext, useEffect, useId, useRef, useState } from "react";
import { ContactForm } from "@/components/contact-form";
import { buttonClass } from "@/components/ui";

type Inquiry = { value: string; label: string };

type ContactContextValue = { open: (inquiryType?: string) => void };

const ContactContext = createContext<ContactContextValue>({ open: () => {} });

export function useContact(): ContactContextValue {
  return useContext(ContactContext);
}

export function ContactLink({
  children,
  tone = "gold",
  className = "",
  onOpen,
  inquiryType,
}: {
  children: React.ReactNode;
  tone?: "gold" | "ink" | "ghost" | "cream";
  className?: string;
  onOpen?: () => void;
  inquiryType?: string;
}) {
  const { open } = useContact();
  const href = inquiryType ? `/contact?type=${encodeURIComponent(inquiryType)}` : "/contact";
  return (
    <a
      href={href}
      className={`${buttonClass(tone)} ${className}`}
      aria-haspopup="dialog"
      onClick={(event) => {
        event.preventDefault();
        onOpen?.();
        open(inquiryType);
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
  inquiryType?: string;
}) {
  return <ContactLink {...props} />;
}

export function ContactProvider({
  label,
  success,
  successFallback,
  submitLabel,
  siteKey,
  inquiryTypes,
  languageNote,
  emailConfigured,
  directEmail,
  inquiryTypeRequired = false,
  children,
}: {
  label: string;
  success: string;
  successFallback: string;
  submitLabel: string;
  siteKey: string;
  inquiryTypes: Inquiry[];
  languageNote: string;
  emailConfigured: boolean;
  directEmail: string;
  inquiryTypeRequired?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [inquiryType, setInquiryType] = useState<string | undefined>();
  const titleId = useId();
  const dialog = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | SVGElement | null>(null);

  function show(type?: string) {
    opener.current = document.activeElement instanceof HTMLElement || document.activeElement instanceof SVGElement ? document.activeElement : null;
    setInquiryType(type);
    setOpen(true);
  }

  function hide() {
    const target = opener.current;
    setOpen(false);
    window.requestAnimationFrame(() => target?.focus());
  }

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const node = dialog.current;
    if (!node) {
      document.body.style.overflow = previous;
      return;
    }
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
      document.body.style.overflow = previous;
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <ContactContext.Provider value={{ open: show }}>
      <div inert={open ? true : undefined} aria-hidden={open ? true : undefined}>
        {children}
      </div>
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
              <ContactForm
                key={inquiryType ?? "none"}
                submitLabel={submitLabel}
                success={success}
                successFallback={successFallback}
                siteKey={siteKey}
                inquiryTypes={inquiryTypes}
                defaultInquiry={inquiryType}
                languageNote={languageNote}
                emailConfigured={emailConfigured}
                directEmail={directEmail}
                inquiryTypeRequired={inquiryTypeRequired}
              />
            </div>
          </div>
        </div>
      ) : null}
    </ContactContext.Provider>
  );
}
