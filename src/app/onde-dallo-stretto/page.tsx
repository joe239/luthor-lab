import type { Metadata } from "next";

import { LabNav } from "@/components/lab/LabChrome";

import OndeLocaleRedirect from "./OndeLocaleRedirect";

/* Link-preview copy is Italian: the gate URL is what gets shared, and the app's
   home audience is Italian — the "Choose your language" copy made ugly previews. */
const GATE_TITLE = "Onde dallo Stretto — le radio di Sicilia e Calabria";
/* SEO meta description (not shown in link previews). */
const GATE_DESCRIPTION =
  "Stanco delle solite playlist? Passa alla radio! Le radio di Sicilia e Calabria in streaming, come su un'autoradio anni '90. Gratis, senza pubblicità aggiuntiva e senza registrazione.";
/* Link previews carry only the hook — the rest is what people write themselves
   when sharing, and WhatsApp already shows the domain. */
const GATE_PREVIEW_DESCRIPTION = "Stanco delle solite playlist? Passa alla radio!";

export const metadata: Metadata = {
  title: GATE_TITLE,
  description: GATE_DESCRIPTION,
  alternates: {
    canonical: "https://luthorlab.com/onde-dallo-stretto",
  },
  openGraph: {
    title: GATE_TITLE,
    description: GATE_PREVIEW_DESCRIPTION,
    url: "https://luthorlab.com/onde-dallo-stretto",
    type: "website",
    locale: "it_IT",
    images: [
      {
        url: "https://luthorlab.com/lab/onde-og.jpg",
        width: 1200,
        height: 630,
        alt: "Onde dallo Stretto app — tuned to 106.8 FM, SEGNALE BLU",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: GATE_TITLE,
    description: GATE_PREVIEW_DESCRIPTION,
    images: ["https://luthorlab.com/lab/onde-og.jpg"],
  },
};

export const dynamic = "force-static";

/* Primary redirect: blocking <head> script on full document load (root layout).
   Soft-nav fallback: OndeLocaleRedirect. Prefer plain <a> links to this path. */

export default function OndeDalloStrettoGatePage() {
  return (
    <div className="lab-root lab-root--onde">
      <OndeLocaleRedirect />
      <LabNav mark="accent" />
      <main className="lab-main">
        <div className="lab-wrap">
          <p className="onde-lang-gate">Onde dallo Stretto</p>
          <noscript>
            <p className="onde-lang-gate-links">
              <a href="/onde-dallo-stretto/it">Italiano</a>
              {" · "}
              <a href="/onde-dallo-stretto/en">English</a>
              {" · "}
              <a href="/onde-dallo-stretto/ja">日本語</a>
              {" · "}
              <a href="/onde-dallo-stretto/fr">Français</a>
              {" · "}
              <a href="/onde-dallo-stretto/de">Deutsch</a>
            </p>
          </noscript>
        </div>
      </main>
    </div>
  );
}
