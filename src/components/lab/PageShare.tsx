"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  label: string;
  copied: string;
  text: string;
  url: string;
  children?: ReactNode;
  buttonContent?: ReactNode;
};

export default function PageShare({ label, copied, text, url, children, buttonContent }: Props) {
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
          await navigator.share({ text, url });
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
      <link rel="stylesheet" href="/lab/page-share.css" precedence="product" />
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
          {buttonContent ?? (
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 15V2.25m-4.5 4.5 4.5-4.5 4.5 4.5M7.25 9.5H5.5a1.75 1.75 0 0 0-1.75 1.75v8.5A1.75 1.75 0 0 0 5.5 21.5h13a1.75 1.75 0 0 0 1.75-1.75v-8.5A1.75 1.75 0 0 0 18.5 9.5h-1.75" />
            </svg>
          )}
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
