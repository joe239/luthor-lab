import type { ReactNode } from "react";

import {
  AppStoreBadge,
  LabFooter,
  LabNav,
  LAB_CONTACT_EMAIL,
} from "@/components/lab/LabChrome";
import PageShare from "@/components/lab/PageShare";
import ShareInvite from "@/components/lab/ShareInvite";

import {
  ONDE_APP_STORE_URL,
  ONDE_CARPLAY_SRC,
  ONDE_GOOGLE_PLAY_URL,
  ONDE_STRINGS,
  type OndeLocale,
} from "./content";
import OndeLangSwitcher from "./OndeLangSwitcher";

const shareLabels: Record<OndeLocale, [page: string, copied: string, invitation: string, action: string]> = {
  it: ["Condividi questa pagina", "Copiato", "Non tenerla solo per te", "Condividi Onde"],
  en: ["Share this page", "Copied", "Don’t keep it to yourself", "Share Onde"],
  ja: ["このページを共有", "コピーしました", "友だちにも教えよう", "Ondeをシェア"],
  fr: ["Partager cette page", "Copié", "Parlez-en à vos amis", "Partager Onde"],
  de: ["Diese Seite teilen", "Kopiert", "Sag es deinen Freunden", "Onde teilen"],
  es: ["Compartir esta página", "Copiado", "Cuéntaselo a tus amigos", "Compartir Onde"],
  pl: ["Udostępnij tę stronę", "Skopiowano", "Powiedz znajomym", "Udostępnij Onde"],
  sl: ["Deli to stran", "Kopirano", "Povej prijateljem", "Deli Onde"],
  el: ["Κοινοποίηση αυτής της σελίδας", "Αντιγράφηκε", "Πες το στους φίλους σου", "Κοινοποίηση του Onde"],
  pt: ["Partilhar esta página", "Copiado", "Conta aos teus amigos", "Partilhar Onde"],
  ro: ["Distribuie această pagină", "Copiat", "Spune-le și prietenilor", "Distribuie Onde"],
  hu: ["Oldal megosztása", "Másolva", "Szólj a barátaidnak", "Az Onde megosztása"],
  cs: ["Sdílet tuto stránku", "Zkopírováno", "Řekni o ní přátelům", "Sdílet Onde"],
  sk: ["Zdieľať túto stránku", "Skopírované", "Povedz o nej priateľom", "Zdieľať Onde"],
  hr: ["Podijeli ovu stranicu", "Kopirano", "Reci prijateljima", "Podijeli Onde"],
  zh: ["分享此页面", "已复制", "和朋友一起听", "分享 Onde"],
  nl: ["Deze pagina delen", "Gekopieerd", "Vertel het je vrienden", "Onde delen"],
  sv: ["Dela den här sidan", "Kopierat", "Tipsa dina vänner", "Dela Onde"],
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
    <div className="onde-carplay">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={ONDE_CARPLAY_SRC} alt={alt} loading="lazy" />
    </div>
  );
}

export default function OndeProduct({ locale }: { locale: OndeLocale }) {
  const t = ONDE_STRINGS[locale];
  const [shareLabel, copied, invitation, action] = shareLabels[locale];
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
      <LabNav />

      <main className="lab-main">
        <div className="lab-wrap">
          <PageShare {...share} label={`${shareLabel} · Onde dallo Stretto`}>
            <OndeLangSwitcher current={locale} />
          </PageShare>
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
            <ShareInvite heading={invitation} message={{ ...share, label: action }} art="radio" />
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
