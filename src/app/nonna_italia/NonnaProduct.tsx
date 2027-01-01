import {
  AppStoreBadge,
  GooglePlayBadge,
  LabFooter,
  LabNav,
  LAB_CONTACT_EMAIL,
} from "@/components/lab/LabChrome";
import PageShare from "@/components/lab/PageShare";

import {
  NONNA_APP_STORE_URL,
  NONNA_GOOGLE_PLAY_URL,
  NONNA_LOCALE_HREFS,
  NONNA_STRINGS,
  type NonnaLocale,
} from "./content";

const SCREENSHOT_SRCS = [
  "/lab/nonna-shot-home.jpg",
  "/lab/nonna-shot-info.jpg",
  "/lab/nonna-shot-android.jpg",
] as const;

// The open box and arrow stay recognisable even at the smaller toolbar size.
function ShareIcon() {
  return (
    <svg
      className="nonna-share-icon"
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

function VoiceWave() {
  return (
    <svg className="nonna-wave" aria-hidden="true" fill="none">
      <defs>
        <pattern id="nonna-voice" width="92" height="26" patternUnits="userSpaceOnUse">
          <path
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            d="M2 12v2m5-4v6m5-9v12m5-16v20m5-15v10m5-7v4m5-3v2m5-2v2m5-4v6m5-11v16m5-20v24m5-18v12m5-10v8m5-12v16m5-11v6m5-5v4m5-3v2m5-2v2"
          />
        </pattern>
        <linearGradient id="nonna-fade">
          <stop stopColor="white" stopOpacity=".15" />
          <stop offset=".5" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity=".15" />
        </linearGradient>
        <mask id="nonna-wave-mask">
          <rect width="100%" height="100%" fill="url(#nonna-fade)" />
        </mask>
      </defs>
      <rect width="100%" height="100%" fill="url(#nonna-voice)" mask="url(#nonna-wave-mask)" />
    </svg>
  );
}

/* Plain <a> for cross-locale links: each language variant is its own static
   document, a full load keeps the exported HTML (and its lang) authoritative. */
export default function NonnaProduct({ locale }: { locale: NonnaLocale }) {
  const t = NONNA_STRINGS[locale];
  const { heading, ...message } = t.share;
  const share = { ...message, url: t.canonical };
  const other: NonnaLocale = locale === "en" ? "it" : "en";

  return (
    <div className="lab-root lab-root--nonna">
      <link rel="stylesheet" href="/lab/nonna-share.css" precedence="product" />
      <LabNav />

      <main className="lab-main">
        <div className="lab-wrap nonna-tools">
          <nav className="nonna-lang" aria-label="Language">
            <span aria-current="page">{t.switcherLabel}</span>
            <a href={NONNA_LOCALE_HREFS[other]}>
              {NONNA_STRINGS[other].switcherLabel}
            </a>
          </nav>
          <PageShare {...share} buttonContent={<ShareIcon />} />
        </div>

        <header className="lab-hero">
          <div className="lab-wrap">
            <p className="lab-kicker">LUTHOR Lab</p>
            <h1>
              Nonna <span className="lab-hero-accent">Italia</span>
            </h1>
            <p className="lab-hero-lede">{t.lede}</p>
          </div>
        </header>

        <section className="lab-section">
          <div className="lab-wrap">
            <p className="lab-product-lead">{t.lead}</p>

            {/* The home-screen composition: sky, icon tile, ground. */}
            <div className="nonna-showcase">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="nonna-icon-tile"
                src="/lab/nonna-icon.png"
                alt={t.iconAlt}
                width={128}
                height={128}
              />
            </div>

            <section className="nonna-invite" aria-labelledby="share-heading">
              <h2 id="share-heading">
                {heading}
                <VoiceWave />
              </h2>
              <PageShare
                {...share}
                buttonContent={
                  <>
                    <ShareIcon />
                    <span>{share.label}</span>
                  </>
                }
              />
            </section>

            {/* Info-screen style: white cards on the pale azure paper. */}
            <div className="nonna-info-band">
              {t.cards.map((card) => (
                <div key={card.title} className="nonna-card">
                  <strong>{card.title}</strong>
                  {card.body}
                </div>
              ))}
            </div>

            <div className="lab-shots">
              {SCREENSHOT_SRCS.map((src, i) => (
                <div key={src} className="lab-shot">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={t.shotAlts[i]} loading="lazy" />
                </div>
              ))}
            </div>

            <div className="lab-store">
              <AppStoreBadge storeUrl={NONNA_APP_STORE_URL} />
              <GooglePlayBadge storeUrl={NONNA_GOOGLE_PLAY_URL} />
            </div>
          </div>
        </section>
      </main>

      <LabFooter
        note={
          <>
            {t.footerNote}{" "}
            <a href={`mailto:${LAB_CONTACT_EMAIL}`}>{t.supportLabel}</a>
            {" · "}
            <a href={t.privacyHref}>{t.privacyLabel}</a>
          </>
        }
      />
    </div>
  );
}
