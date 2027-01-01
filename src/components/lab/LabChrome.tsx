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
  mark?: "ochre" | "accent" | "signed";
} = {}) {
  const signed = mark === "signed";
  const logoClass = signed ? "lab-logo-mark lab-logo-mark--signed" : "lab-logo-mark";
  return (
    <nav className="lab-nav">
      <div className="lab-wrap lab-nav-inner">
        <Link
          href="/"
          className={brandText === "L" ? logoClass : "lab-kicker lab-nav-eyebrow"}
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
              <path d="M0 0H11V33H25V42H0Z" />
              <path
                fill="#3C3C3C"
                d="M0.79899 41.24101L1.40101 41.24101L1.40101 40.63899L0.79899 40.63899Z M0.79899 39.12101L1.40101 39.12101L1.40101 38.51899L0.79899 38.51899Z M0.79899 37.00101L1.40101 37.00101L1.40101 36.39899L0.79899 36.39899Z M0.79899 34.88101L1.40101 34.88101L1.40101 34.27899L0.79899 34.27899Z M0.79899 32.76101L1.40101 32.76101L1.40101 32.15899L0.79899 32.15899Z M0.79899 30.64101L1.40101 30.64101L1.40101 30.03899L0.79899 30.03899Z M0.79899 28.52101L1.40101 28.52101L1.40101 27.91899L0.79899 27.91899Z M0.79899 26.40101L1.40101 26.40101L1.40101 25.79899L0.79899 25.79899Z M0.80064 24.27936L1.39936 24.27936L1.39936 23.68064L0.80064 23.68064Z M0.83629 22.12371L1.36371 22.12371L1.36371 21.59629L0.83629 21.59629Z M0.90351 19.93649L1.29649 19.93649L1.29649 19.54351L0.90351 19.54351Z M0.98237 17.73763L1.21763 17.73763L1.21763 17.50237L0.98237 17.50237Z M2.99899 41.24101L3.60101 41.24101L3.60101 40.63899L2.99899 40.63899Z M2.35936 39.76064L4.24064 39.76064L4.24064 37.87936L2.35936 37.87936Z M2.35936 37.64064L4.24064 37.64064L4.24064 35.75936L2.35936 35.75936Z M2.35936 35.52064L4.24064 35.52064L4.24064 33.63936L2.35936 33.63936Z M2.35936 33.40064L4.24064 33.40064L4.24064 31.51936L2.35936 31.51936Z M2.35936 31.28064L4.24064 31.28064L4.24064 29.39936L2.35936 29.39936Z M2.35936 29.16064L4.24064 29.16064L4.24064 27.27936L2.35936 27.27936Z M2.35936 27.04064L4.24064 27.04064L4.24064 25.15936L2.35936 25.15936Z M2.3645 24.9155L4.2355 24.9155L4.2355 23.0445L2.3645 23.0445Z M2.47591 22.68409L4.12409 22.68409L4.12409 21.03591L2.47591 21.03591Z M2.68595 20.35405L3.91405 20.35405L3.91405 19.12595L2.68595 19.12595Z M2.93241 17.98759L3.66759 17.98759L3.66759 17.25241L2.93241 17.25241Z M3.15302 15.64698L3.44698 15.64698L3.44698 15.35302L3.15302 15.35302Z M5.19899 41.24101L5.80101 41.24101L5.80101 40.63899L5.19899 40.63899Z M4.55936 39.76064L6.44064 39.76064L6.44064 37.87936L4.55936 37.87936Z M4.55936 37.64064L6.44064 37.64064L6.44064 35.75936L4.55936 35.75936Z M4.55936 35.52064L6.44064 35.52064L6.44064 33.63936L4.55936 33.63936Z M4.55936 33.40064L6.44064 33.40064L6.44064 31.51936L4.55936 31.51936Z M4.55936 31.28064L6.44064 31.28064L6.44064 29.39936L4.55936 29.39936Z M4.55936 29.16064L6.44064 29.16064L6.44064 27.27936L4.55936 27.27936Z M4.55936 27.04064L6.44064 27.04064L6.44064 25.15936L4.55936 25.15936Z M4.5645 24.9155L6.4355 24.9155L6.4355 23.0445L4.5645 23.0445Z M4.67591 22.68409L6.32409 22.68409L6.32409 21.03591L4.67591 21.03591Z M4.88595 20.35405L6.11405 20.35405L6.11405 19.12595L4.88595 19.12595Z M5.13241 17.98759L5.86759 17.98759L5.86759 17.25241L5.13241 17.25241Z M5.35302 15.64698L5.64698 15.64698L5.64698 15.35302L5.35302 15.35302Z M7.39899 41.24101L8.00101 41.24101L8.00101 40.63899L7.39899 40.63899Z M6.75936 39.76064L8.64064 39.76064L8.64064 37.87936L6.75936 37.87936Z M6.75936 37.64064L8.64064 37.64064L8.64064 35.75936L6.75936 35.75936Z M6.75936 35.52064L8.64064 35.52064L8.64064 33.63936L6.75936 33.63936Z M6.75936 33.40064L8.64064 33.40064L8.64064 31.51936L6.75936 31.51936Z M6.75936 31.28064L8.64064 31.28064L8.64064 29.39936L6.75936 29.39936Z M6.75936 29.16064L8.64064 29.16064L8.64064 27.27936L6.75936 27.27936Z M6.75936 27.04064L8.64064 27.04064L8.64064 25.15936L6.75936 25.15936Z M6.7645 24.9155L8.6355 24.9155L8.6355 23.0445L6.7645 23.0445Z M6.87591 22.68409L8.52409 22.68409L8.52409 21.03591L6.87591 21.03591Z M7.08595 20.35405L8.31405 20.35405L8.31405 19.12595L7.08595 19.12595Z M7.33241 17.98759L8.06759 17.98759L8.06759 17.25241L7.33241 17.25241Z M7.55302 15.64698L7.84698 15.64698L7.84698 15.35302L7.55302 15.35302Z M9.59899 41.24101L10.20101 41.24101L10.20101 40.63899L9.59899 40.63899Z M8.95936 39.76064L10.84064 39.76064L10.84064 37.87936L8.95936 37.87936Z M8.95936 37.64064L10.84064 37.64064L10.84064 35.75936L8.95936 35.75936Z M8.95936 35.52064L10.84064 35.52064L10.84064 33.63936L8.95936 33.63936Z M9.61781 32.74219L10.18219 32.74219L10.18219 32.17781L9.61781 32.17781Z M9.61781 30.62219L10.18219 30.62219L10.18219 30.05781L9.61781 30.05781Z M9.61781 28.50219L10.18219 28.50219L10.18219 27.93781L9.61781 27.93781Z M9.61781 26.38219L10.18219 26.38219L10.18219 25.81781L9.61781 25.81781Z M9.61935 24.26065L10.18065 24.26065L10.18065 23.69935L9.61935 23.69935Z M9.65277 22.10723L10.14723 22.10723L10.14723 21.61277L9.65277 21.61277Z M9.71579 19.92421L10.08421 19.92421L10.08421 19.55579L9.71579 19.55579Z M9.78972 17.73028L10.01028 17.73028L10.01028 17.50972L9.78972 17.50972Z M11.79899 41.24101L12.40101 41.24101L12.40101 40.63899L11.79899 40.63899Z M11.15936 39.76064L13.04064 39.76064L13.04064 37.87936L11.15936 37.87936Z M11.15936 37.64064L13.04064 37.64064L13.04064 35.75936L11.15936 35.75936Z M11.15936 35.52064L13.04064 35.52064L13.04064 33.63936L11.15936 33.63936Z M13.99972 41.24028L14.60028 41.24028L14.60028 40.63972L13.99972 40.63972Z M13.36162 39.75838L15.23838 39.75838L15.23838 37.88162L13.36162 37.88162Z M13.36162 37.63838L15.23838 37.63838L15.23838 35.76162L13.36162 35.76162Z M13.36162 35.51838L15.23838 35.51838L15.23838 33.64162L13.36162 33.64162Z M16.24206 41.19794L16.75794 41.19794L16.75794 40.68206L16.24206 40.68206Z M15.69394 39.62606L17.30606 39.62606L17.30606 38.01394L15.69394 38.01394Z M15.69394 37.50606L17.30606 37.50606L17.30606 35.89394L15.69394 35.89394Z M15.69394 35.38606L17.30606 35.38606L17.30606 33.77394L15.69394 33.77394Z M18.52593 41.11407L18.87407 41.11407L18.87407 40.76593L18.52593 40.76593Z M18.15604 39.36396L19.24396 39.36396L19.24396 38.27604L18.15604 38.27604Z M18.15604 37.24396L19.24396 37.24396L19.24396 36.15604L18.15604 36.15604Z M18.15604 35.12396L19.24396 35.12396L19.24396 34.03604L18.15604 34.03604Z M20.81811 41.02189L20.98189 41.02189L20.98189 40.85811L20.81811 40.85811Z M20.6441 39.0759L21.1559 39.0759L21.1559 38.5641L20.6441 38.5641Z M20.6441 36.9559L21.1559 36.9559L21.1559 36.4441L20.6441 36.4441Z M20.6441 34.8359L21.1559 34.8359L21.1559 34.3241L20.6441 34.3241Z"
              />
            </svg>
          ) : (
            brandText
          )}
          {signed && (
            <img
              src="/lab/luthor-lab-signature.svg"
              width={96}
              height={46}
              alt="Luthor Lab"
            />
          )}
        </Link>
        {!signed && <span className="lab-nav-spacer" />}
      </div>
    </nav>
  );
}

export function LabFooter({ note, share }: { note?: ReactNode; share?: ReactNode }) {
  return (
    <footer className={share ? "lab-footer lab-footer--share" : "lab-footer"}>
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
        {share}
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
