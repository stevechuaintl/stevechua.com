import type { ReactNode } from "react";

export function BulbQuote({
  children,
  attribution,
  light = false,
}: {
  children: ReactNode;
  attribution?: string;
  light?: boolean;
}) {
  return (
    <figure className={light ? "bulb-quote is-light" : "bulb-quote"}>
      <svg className="bulb-quote-svg" viewBox="0 0 200 280" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M100 18c-32 0-56 24-56 56 0 24 12 40 26 54 9 9 14 16 14 28h32c0-12 5-19 14-28 14-14 26-30 26-54 0-32-24-56-56-56zm-22 148h44m-40 12h36m-30 12h24M96 202h8v18h-8z"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
      <blockquote className="bulb-quote-copy">
        <p>{children}</p>
        {attribution ? <footer>{attribution}</footer> : null}
      </blockquote>
    </figure>
  );
}
