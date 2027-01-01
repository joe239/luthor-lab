import Link from "next/link";
import type { ReactNode } from "react";

import "./lab.css";

export const LAB_CONTACT_EMAIL = "info@luthorlab.com";

/* Shared chrome for the LUTHOR Lab marketing pages. Pure presentational
   server components — no auth, no Supabase, statically generated. */

export function LabNav({
  brandText = "L",
  mark,
}: {
  brandText?: string;
  mark?: "ochre" | "accent";
} = {}) {
  return (
    <nav className="lab-nav">
      <div className="lab-wrap lab-nav-inner">
        <Link
          href="/"
          className={
            brandText === "L" ? "lab-logo-mark" : "lab-kicker lab-nav-eyebrow"
          }
          aria-label="LUTHOR Lab home"
        >
          {mark ? (
            <svg
              width="37"
              height="46"
              viewBox="-3 -9 48 60"
              fill={mark === "accent" ? "currentColor" : "#D99B0B"}
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M0 0H11V33H25V42H0Z M5.3695 36.6695h1.0811v1.0811h-1.0811Z M5.3695 35.2495h1.0811v1.0811h-1.0811Z M5.3695 33.8295h1.0811v1.0811h-1.0811Z M5.3935 32.4335h1.0331v1.0331h-1.0331Z M5.4277 31.0477h0.9645v0.9645h-0.9645Z M5.4674 29.6674h0.8852v0.8852h-0.8852Z M5.511 28.291h0.798v0.798h-0.798Z M5.5578 26.9178h0.7045v0.7045h-0.7045Z M5.6073 25.5473h0.6055v0.6055h-0.6055Z M5.6591 24.1791h0.5017v0.5017h-0.5017Z M5.7131 22.8131h0.3937v0.3937h-0.3937Z M5.7691 21.4491h0.2819v0.2819h-0.2819Z M5.8268 20.0868h0.1665v0.1665h-0.1665Z M6.7895 36.6695h1.0811v1.0811h-1.0811Z M6.7895 35.2495h1.0811v1.0811h-1.0811Z M6.7895 33.8295h1.0811v1.0811h-1.0811Z M6.8135 32.4335h1.0331v1.0331h-1.0331Z M6.8477 31.0477h0.9645v0.9645h-0.9645Z M6.8874 29.6674h0.8852v0.8852h-0.8852Z M6.931 28.291h0.798v0.798h-0.798Z M6.9778 26.9178h0.7045v0.7045h-0.7045Z M7.0273 25.5473h0.6055v0.6055h-0.6055Z M7.0791 24.1791h0.5017v0.5017h-0.5017Z M7.1331 22.8131h0.3937v0.3937h-0.3937Z M7.1891 21.4491h0.2819v0.2819h-0.2819Z M7.2468 20.0868h0.1665v0.1665h-0.1665Z M8.2095 36.6695h1.0811v1.0811h-1.0811Z M8.2095 35.2495h1.0811v1.0811h-1.0811Z M8.2095 33.8295h1.0811v1.0811h-1.0811Z M8.2335 32.4335h1.0331v1.0331h-1.0331Z M8.2677 31.0477h0.9645v0.9645h-0.9645Z M8.3074 29.6674h0.8852v0.8852h-0.8852Z M8.351 28.291h0.798v0.798h-0.798Z M8.3978 26.9178h0.7045v0.7045h-0.7045Z M8.4473 25.5473h0.6055v0.6055h-0.6055Z M8.4991 24.1791h0.5017v0.5017h-0.5017Z M8.5531 22.8131h0.3937v0.3937h-0.3937Z M8.6091 21.4491h0.2819v0.2819h-0.2819Z M8.6668 20.0868h0.1665v0.1665h-0.1665Z M9.6614 36.7014h1.0172v1.0172h-1.0172Z M9.6614 35.2814h1.0172v1.0172h-1.0172Z M9.6614 33.8614h1.0172v1.0172h-1.0172Z M11.127 36.747h0.926v0.926h-0.926Z M11.127 35.327h0.926v0.926h-0.926Z M11.127 33.907h0.926v0.926h-0.926Z M12.5998 36.7998h0.8205v0.8205h-0.8205Z M12.5998 35.3798h0.8205v0.8205h-0.8205Z M12.5998 33.9598h0.8205v0.8205h-0.8205Z M14.0778 36.8578h0.7045v0.7045h-0.7045Z M14.0778 35.4378h0.7045v0.7045h-0.7045Z M14.0778 34.0178h0.7045v0.7045h-0.7045Z M15.56 36.92h0.5799v0.5799h-0.5799Z M15.56 35.5h0.5799v0.5799h-0.5799Z M15.56 34.08h0.5799v0.5799h-0.5799Z M17.0459 36.9859h0.4482v0.4482h-0.4482Z M17.0459 35.5659h0.4482v0.4482h-0.4482Z M17.0459 34.1459h0.4482v0.4482h-0.4482Z M18.5349 37.0549h0.3102v0.3102h-0.3102Z M18.5349 35.6349h0.3102v0.3102h-0.3102Z M18.5349 34.2149h0.3102v0.3102h-0.3102Z M20.0268 37.1268h0.1665v0.1665h-0.1665Z M20.0268 35.7068h0.1665v0.1665h-0.1665Z M20.0268 34.2868h0.1665v0.1665h-0.1665Z"
              />
            </svg>
          ) : (
            brandText
          )}
        </Link>
        <span className="lab-nav-spacer" />
      </div>
    </nav>
  );
}

export function LabFooter({ note }: { note?: ReactNode }) {
  return (
    <footer className="lab-footer">
      <div className="lab-wrap lab-footer-top">
        {note ? (
          <div className="lab-footer-brand">
            <p className="lab-footer-note">{note}</p>
          </div>
        ) : null}
        <p className="lab-footer-links">
          <Link href="/">Lab</Link> ·{" "}
          <a href={`mailto:${LAB_CONTACT_EMAIL}`}>{LAB_CONTACT_EMAIL}</a> · ©
          2026 LUTHOR Lab · Luxembourg
        </p>
      </div>
    </footer>
  );
}

export const RISKPRO_APP_STORE_URL =
  "https://apps.apple.com/us/app/riskpro/id1476150467";

export const RISKPRO_GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.cusmanodev.riskpro";

/**
 * Store buttons — markup/asset structure reused from the iMeditazione site
 * (icon + two-line label pill), restyled with the Lab design tokens.
 * Until launch `storeUrl` is null and the badge shows a "Coming soon" pill.
 */
export function AppStoreBadge({
  storeUrl = null,
  soonLabel = "Coming soon to the",
  downloadLabel = "Download on the",
}: {
  storeUrl?: string | null;
  soonLabel?: string;
  downloadLabel?: string;
}) {
  if (storeUrl) {
    return (
      <a
        className="lab-store-btn"
        href={storeUrl}
        rel="noreferrer"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="lab-store-btn-icon" src="/lab/store-apple.png" alt="" />
        <span className="lab-store-btn-text">
          <small>{downloadLabel}</small>
          <strong>App Store</strong>
        </span>
      </a>
    );
  }
  return (
    <span className="lab-store-btn lab-store-btn--soon">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="lab-store-btn-icon" src="/lab/store-apple.png" alt="" />
      <span className="lab-store-btn-text">
        <small>{soonLabel}</small>
        <strong>App Store</strong>
      </span>
    </span>
  );
}

export function GooglePlayBadge({
  storeUrl = null,
  soonLabel = "Coming soon on",
}: {
  storeUrl?: string | null;
  soonLabel?: string;
}) {
  if (storeUrl) {
    return (
      <a
        className="lab-store-btn"
        href={storeUrl}
        rel="noreferrer"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="lab-store-btn-icon"
          src="/lab/store-googleplay.png"
          alt=""
        />
        <span className="lab-store-btn-text">
          <small>Get it on</small>
          <strong>Google Play</strong>
        </span>
      </a>
    );
  }
  return (
    <span className="lab-store-btn lab-store-btn--soon">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="lab-store-btn-icon"
        src="/lab/store-googleplay.png"
        alt=""
      />
      <span className="lab-store-btn-text">
        <small>{soonLabel}</small>
        <strong>Google Play</strong>
      </span>
    </span>
  );
}
