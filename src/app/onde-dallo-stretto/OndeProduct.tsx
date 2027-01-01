import type { ReactNode } from "react";

import {
  AppStoreBadge,
  LabFooter,
  LabNav,
  LAB_CONTACT_EMAIL,
} from "@/components/lab/LabChrome";
import ShareInvite from "@/components/lab/ShareInvite";

import {
  ONDE_APP_STORE_URL,
  ONDE_CARPLAY_SRC,
  ONDE_GOOGLE_PLAY_URL,
  ONDE_STRINGS,
  type OndeLocale,
} from "./content";
import styles from "./CarplayShot.module.css";
import OndeLangSwitcher from "./OndeLangSwitcher";

const shareLabels: Record<OndeLocale, [copied: string, invitation: string, action: string]> = {
  it: ["Copiato", "Non tenerla solo per te", "Condividi Onde"],
  en: ["Copied", "Don’t keep it to yourself", "Share Onde"],
  ja: ["コピーしました", "友だちにも教えよう", "Ondeをシェア"],
  fr: ["Copié", "Parlez-en à vos amis", "Partager Onde"],
  de: ["Kopiert", "Sag es deinen Freunden", "Onde teilen"],
  es: ["Copiado", "Cuéntaselo a tus amigos", "Compartir Onde"],
  pl: ["Skopiowano", "Powiedz znajomym", "Udostępnij Onde"],
  sl: ["Kopirano", "Povej prijateljem", "Deli Onde"],
  el: ["Αντιγράφηκε", "Πες το στους φίλους σου", "Κοινοποίηση του Onde"],
  pt: ["Copiado", "Conta aos teus amigos", "Partilhar Onde"],
  ro: ["Copiat", "Spune-le și prietenilor", "Distribuie Onde"],
  hu: ["Másolva", "Szólj a barátaidnak", "Az Onde megosztása"],
  cs: ["Zkopírováno", "Řekni o ní přátelům", "Sdílet Onde"],
  sk: ["Skopírované", "Povedz o nej priateľom", "Zdieľať Onde"],
  hr: ["Kopirano", "Reci prijateljima", "Podijeli Onde"],
  zh: ["已复制", "和朋友一起听", "分享 Onde"],
  nl: ["Gekopieerd", "Vertel het je vrienden", "Onde delen"],
  sv: ["Kopierat", "Tipsa dina vänner", "Dela Onde"],
};

/** Render light **bold** markers from content strings. */
function richText(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

function StoreButtons({ getApple, getGoogle }: { getApple: string; getGoogle: string }) {
  return (
    <>
      <AppStoreBadge storeUrl={ONDE_APP_STORE_URL} downloadLabel={getApple} />
      <a
        className="lab-store-btn"
        href={ONDE_GOOGLE_PLAY_URL}
        rel="noreferrer"
      >
        <svg
          className="lab-store-btn-icon"
          viewBox="0 0 24 24"
          aria-hidden="true"
          focusable="false"
        >
          <path
            fill="#ebe8de"
            d="M5.2 2.1A1.6 1.6 0 0 0 2.8 3.5v17a1.6 1.6 0 0 0 2.4 1.4l15.2-8.5a1.6 1.6 0 0 0 0-2.8L5.2 2.1Z"
          />
        </svg>
        <span className="lab-store-btn-text">
          <small>{getGoogle}</small>
          <strong>Google Play</strong>
        </span>
      </a>
    </>
  );
}

function CarplayShot({ alt }: { alt: string }) {
  return (
    <div className={`onde-carplay ${styles.dashboard}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={ONDE_CARPLAY_SRC} alt={alt} loading="lazy" />
      {/* Only the inset pixels. The orange L is part of the 1670 × 942 dashboard. */}
      <svg aria-hidden="true" focusable="false" viewBox="-496.5 -476.75 1670 942">
        <path
          fill="#3C3C3C"
          d="M0.7409 50.6315h0.5582v0.5582h-0.5582ZM0.7409 48.4526h0.5582v0.5582h-0.5582ZM0.7409 46.2737h0.5582v0.5582h-0.5582ZM0.7409 44.0948h0.5582v0.5582h-0.5582ZM0.7409 41.9159h0.5582v0.5582h-0.5582ZM0.7409 39.737h0.5582v0.5582h-0.5582ZM0.7409 37.5581h0.5582v0.5582h-0.5582ZM0.7409 35.3792h0.5582v0.5582h-0.5582ZM0.7424 33.2018h0.5552v0.5552h-0.5552ZM0.7755 31.056h0.4891v0.4891h-0.4891ZM0.8378 28.9395h0.3644v0.3644h-0.3644ZM0.9109 26.8337h0.2182v0.2182h-0.2182ZM2.7809 50.6315h0.5582v0.5582h-0.5582ZM2.1877 47.8594h1.7445v1.7445h-1.7445ZM2.1877 45.6805h1.7445v1.7445h-1.7445ZM2.1877 43.5016h1.7445v1.7445h-1.7445ZM2.1877 41.3228h1.7445v1.7445h-1.7445ZM2.1877 39.1439h1.7445v1.7445h-1.7445ZM2.1877 36.965h1.7445v1.7445h-1.7445ZM2.1877 34.7861h1.7445v1.7445h-1.7445ZM2.1925 32.612h1.7349v1.7349h-1.7349ZM2.2958 30.5364h1.5283v1.5283h-1.5283ZM2.4906 28.5523h1.1388v1.1388h-1.1388ZM2.7191 26.6019h0.6817v0.6817h-0.6817ZM2.9237 24.6276h0.2726v0.2726h-0.2726ZM4.8209 50.6315h0.5582v0.5582h-0.5582ZM4.2277 47.8594h1.7445v1.7445h-1.7445ZM4.2277 45.6805h1.7445v1.7445h-1.7445ZM4.2277 43.5016h1.7445v1.7445h-1.7445ZM4.2277 41.3228h1.7445v1.7445h-1.7445ZM4.2277 39.1439h1.7445v1.7445h-1.7445ZM4.2277 36.965h1.7445v1.7445h-1.7445ZM4.2277 34.7861h1.7445v1.7445h-1.7445ZM4.2326 32.612h1.7349v1.7349h-1.7349ZM4.3359 30.5364h1.5283v1.5283h-1.5283ZM4.5306 28.5523h1.1388v1.1388h-1.1388ZM4.7592 26.6019h0.6817v0.6817h-0.6817ZM4.9637 24.6276h0.2726v0.2726h-0.2726ZM6.8609 50.6315h0.5582v0.5582h-0.5582ZM6.2677 47.8594h1.7445v1.7445h-1.7445ZM6.2677 45.6805h1.7445v1.7445h-1.7445ZM6.2677 43.5016h1.7445v1.7445h-1.7445ZM6.2677 41.3228h1.7445v1.7445h-1.7445ZM6.2677 39.1439h1.7445v1.7445h-1.7445ZM6.2677 36.965h1.7445v1.7445h-1.7445ZM6.2677 34.7861h1.7445v1.7445h-1.7445ZM6.2726 32.612h1.7349v1.7349h-1.7349ZM6.3758 30.5364h1.5283v1.5283h-1.5283ZM6.5706 28.5523h1.1388v1.1388h-1.1388ZM6.7991 26.6019h0.6817v0.6817h-0.6817ZM7.0037 24.6276h0.2726v0.2726h-0.2726ZM8.9009 50.6315h0.5582v0.5582h-0.5582ZM8.3078 47.8594h1.7445v1.7445h-1.7445ZM8.3078 45.6805h1.7445v1.7445h-1.7445ZM8.3078 43.5016h1.7445v1.7445h-1.7445ZM8.9184 41.9334h0.5233v0.5233h-0.5233ZM8.9184 39.7545h0.5233v0.5233h-0.5233ZM8.9184 37.5756h0.5233v0.5233h-0.5233ZM8.9184 35.3967h0.5233v0.5233h-0.5233ZM8.9198 33.2192h0.5205v0.5205h-0.5205ZM8.9508 31.0713h0.4585v0.4585h-0.4585ZM9.0092 28.9509h0.3416v0.3416h-0.3416ZM9.0778 26.8405h0.2045v0.2045h-0.2045ZM10.9409 50.6315h0.5582v0.5582h-0.5582ZM10.3478 47.8594h1.7445v1.7445h-1.7445ZM10.3478 45.6805h1.7445v1.7445h-1.7445ZM10.3478 43.5016h1.7445v1.7445h-1.7445ZM12.9816 50.6321h0.5569v0.5569h-0.5569ZM12.3898 47.8615h1.7403v1.7403h-1.7403ZM12.3898 45.6826h1.7403v1.7403h-1.7403ZM12.3898 43.5037h1.7403v1.7403h-1.7403ZM15.0608 50.6714h0.4784v0.4784h-0.4784ZM14.5525 47.9842h1.4949v1.4949h-1.4949ZM14.5525 45.8053h1.4949v1.4949h-1.4949ZM14.5525 43.6264h1.4949v1.4949h-1.4949ZM17.1786 50.7492h0.3228v0.3228h-0.3228ZM16.8356 48.2273h1.0088v1.0088h-1.0088ZM16.8356 46.0484h1.0088v1.0088h-1.0088ZM16.8356 43.8695h1.0088v1.0088h-1.0088ZM19.3041 50.8346h0.1519v0.1519h-0.1519ZM19.1427 48.4944h0.4746v0.4746h-0.4746ZM19.1427 46.3155h0.4746v0.4746h-0.4746ZM19.1427 44.1366h0.4746v0.4746h-0.4746Z"
        />
      </svg>
    </div>
  );
}

export default function OndeProduct({ locale }: { locale: OndeLocale }) {
  const t = ONDE_STRINGS[locale];
  const [copied, invitation, action] = shareLabels[locale];
  const share = {
    copied,
    title: locale === "it" ? "Scarica Onde dallo Stretto!" : "Get Onde dallo Stretto!",
    text:
      locale === "it"
        ? "Riscopri la magia di ascoltare le radio italiane come in macchina negli anni ’90. Gratis, senza pubblicità aggiunta e senza registrazione."
        : "Tune Italian radio the way you would on a ’90s car stereo. Free, with no added ads and no sign-up.",
    url: "https://luthorlab.com/onde-dallo-stretto/",
  };
  const leadParas = Array.isArray(t.lead) ? t.lead : [t.lead];
  const sections = t.sections?.filter(
    (s) => s.title || s.paragraphs.length > 0 || (s.bullets?.length ?? 0) > 0,
  );
  const hasSections = Boolean(sections && sections.length > 0);

  return (
    <div className="lab-root lab-root--onde" lang={locale}>
      <LabNav mark="accent" />

      <main className="lab-main">
        <div className="lab-wrap">
          <OndeLangSwitcher current={locale} />
        </div>

        <header className="lab-hero">
          <div className="lab-wrap onde-hero-wrap">
            <div className="onde-hero-copy">
              <p className="lab-kicker">{t.kicker}</p>
              <h1>Onde dallo Stretto</h1>
              <p className="lab-hero-lede">{t.lede}</p>
              {t.subhead ? <p className="onde-subhead">{t.subhead}</p> : null}
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="onde-app-icon"
              src="/lab/onde-icon.png"
              alt={t.iconAlt}
            />
          </div>
          <div className="lab-wrap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="onde-skyline"
              src="/lab/onde-skyline.png"
              alt={t.skylineAlt}
              width={1536}
              height={620}
            />
            <p className="onde-store-hint onde-store-hint--hero">{t.storeHint}</p>
            <div className="onde-skyline-store">
              <StoreButtons getApple={t.getApple} getGoogle={t.getGoogle} />
            </div>
          </div>
        </header>

        <section className="lab-section lab-section--pad-top">
          <div className="lab-wrap">
            {leadParas.map((para) => (
              <p key={para} className="lab-product-lead">
                {richText(para)}
              </p>
            ))}
            {t.features.length > 0 ? (
              <ul className="onde-features">
                {t.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            ) : null}

            {hasSections ? (
              <div className="onde-copy-sections">
                {sections!.map((section) => {
                  const isInAuto =
                    section.title.toLowerCase() === "in auto";
                  return (
                    <section key={section.title} className="onde-copy-section">
                      <h2 className="onde-section-title">{section.title}</h2>
                      {section.paragraphs.map((para) => (
                        <p key={para} className="lab-product-lead">
                          {richText(para)}
                        </p>
                      ))}
                      {section.bullets && section.bullets.length > 0 ? (
                        <ul className="onde-features">
                          {section.bullets.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      ) : null}
                      {isInAuto ? <CarplayShot alt={t.carplayAlt} /> : null}
                    </section>
                  );
                })}
              </div>
            ) : (
              <CarplayShot alt={t.carplayAlt} />
            )}
          </div>
        </section>

        <section
          className="lab-section lab-section--onde"
          aria-label={t.shotsLabel}
        >
          <div className="lab-wrap">
            <div className="lab-shots">
              {t.shots.map((shot) => (
                <div key={shot.src} className="lab-shot">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={shot.src} alt={shot.alt} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="lab-section" aria-label={t.storeLabel}>
          <div className="lab-wrap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="onde-phone-radio"
              src="/lab/onde-phone-radio-v8.png"
              alt={t.phoneRadioAlt}
              width={1192}
              height={988}
              loading="lazy"
            />
            <p className="onde-store-hint">{t.storeHint}</p>
            <div className="lab-store">
              <StoreButtons getApple={t.getApple} getGoogle={t.getGoogle} />
            </div>
            <ShareInvite heading={invitation} message={{ ...share, label: action }} art="radio" />
          </div>
        </section>
      </main>

      <LabFooter
        note={
          <>
            {t.noteBefore}{" "}
            <a href={`mailto:${LAB_CONTACT_EMAIL}`}>{t.supportLabel}</a>
            {" · "}
            <a href={t.privacyHref}>{t.privacyLabel}</a>
          </>
        }
      />
    </div>
  );
}
