"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export type ShareMessage = {
  label: string;
  copied: string;
  title: string;
  url: string;
};

type Props = ShareMessage & {
  children?: ReactNode;
  showLabel?: boolean;
};

// The open box and arrow stay recognisable even at the smaller toolbar size.
function ShareIcon() {
  return (
    <svg
      className="lab-share-icon"
      width="28"
      height="28"
      viewBox="0 0 32 32"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 13H9a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V16a3 3 0 0 0-3-3h-2" />
      <path d="M16 20V3m-5 5 5-5 5 5" />
      <path d="M7 7 5 5m20 2 2-2" />
    </svg>
  );
}

export default function PageShare({ label, copied, title, url, children, showLabel }: Props) {
  const button = useRef<HTMLButtonElement>(null);
  const busy = useRef(false);
  const nextTap = useRef(0);
  const [feedback, setFeedback] = useState<"copied" | "manual" | null>(null);

  useEffect(() => {
    if (feedback !== "copied") return;
    const timeout = window.setTimeout(() => setFeedback(null), 2000);
    return () => window.clearTimeout(timeout);
  }, [feedback]);

  async function share() {
    const now = performance.now();
    if (busy.current || now < nextTap.current) return;
    busy.current = true;
    nextTap.current = now + 500;
    setFeedback(null);
    try {
      if (typeof navigator.share === "function") {
        try {
          // The link preview supplies the description. Keep the title for mail subjects.
          await navigator.share({ title, url });
          return;
        } catch (error) {
          if ((error as Error | null)?.name === "AbortError") return;
        }
      }
      try {
        await navigator.clipboard.writeText(url);
        setFeedback("copied");
      } catch {
        setFeedback("manual");
      }
    } finally {
      busy.current = false;
    }
  }

  return (
    <div className="lab-page-share">
      <link rel="stylesheet" href="/lab/page-share.css?v=3" precedence="product" />
      <span className="lab-page-share-status" role="status" aria-live="polite">
        {feedback === "copied" ? copied : ""}
      </span>
      <div className="lab-page-share-anchor">
        <button
          ref={button}
          className="lab-page-share-button"
          type="button"
          data-page-share=""
          aria-label={label}
          title={label}
          onClick={share}
        >
          <ShareIcon />
          {showLabel && <span>{label}</span>}
        </button>
      </div>
      {children}
      {feedback === "manual" && (
        <input
          className="lab-page-share-link"
          aria-label={label}
          value={url}
          readOnly
          autoFocus
          onFocus={(event) => event.currentTarget.select()}
          onClick={(event) => event.currentTarget.select()}
          onBlur={() => setFeedback(null)}
          onKeyDown={(event) => {
            if (event.key === "Escape") button.current?.focus();
          }}
        />
      )}
    </div>
  );
}
