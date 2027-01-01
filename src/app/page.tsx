import Link from "next/link";
import type { Metadata } from "next";
import { LAB_ICONS } from "@/components/lab/labIcons";

import {
  LabFooter,
  LabNav,
  LAB_CONTACT_EMAIL,
} from "@/components/lab/LabChrome";
import PageShare from "@/components/lab/PageShare";
import "./home-share.css";

const HOME_TITLE = "LUTHOR Lab — Apps, experiments, ideas made real.";
const HOME_DESCRIPTION =
  "LUTHOR Lab is an independent digital lab creating focused apps and AI-powered tools for real-world problems.";
const HOME_URL = "https://luthorlab.com/";
const HOME_SHARE_IMAGE = {
  url: `${HOME_URL}lab/luthor-lab-og.png`,
  alt: "The LUTHOR Lab icon, a pixelated ochre L on a charcoal background",
};

export const metadata: Metadata = {
  icons: LAB_ICONS,
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: HOME_URL,
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: HOME_URL,
    type: "website",
    locale: "en_US",
    images: [{ ...HOME_SHARE_IMAGE, width: 1200, height: 630, type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [HOME_SHARE_IMAGE],
  },
};

export const dynamic = "force-static";

function ProductIcon({
  src,
  variant,
}: {
  src: string;
  variant?: "rounded" | "outlined";
}) {
  return (
    <img
      className={variant ? `lab-card-icon lab-card-icon--${variant}` : "lab-card-icon"}
      src={src}
      width={160}
      height={160}
      alt=""
    />
  );
}

export default function LabPage() {
  return (
    <div className="lab-root">
      <LabNav mark="signed" />

      <main className="lab-main">
        <header className="lab-hero lab-hero--v2">
          <div className="lab-wrap">
            <p className="lab-kicker lab-reveal">Independent lab.</p>
            <h1 className="lab-reveal lab-reveal--d1">
              Apps, experiments,
              <br />
              <span className="lab-hero-accent">ideas made real.</span>
            </h1>
            <p className="lab-hero-lede lab-mission lab-reveal lab-reveal--d2">
              LUTHOR Lab is a space for building and exploring. Projects can
              start from a practical problem, a curiosity, or simply an idea
              worth testing — apps, digital tools, small experiments.
            </p>
            <p className="lab-hero-lede lab-mission lab-reveal lab-reveal--d3">
              Everything is developed independently, with a focus on
              simplicity, usefulness, and making things that actually work.
              Some projects become finished products. Others remain
              experiments. The lab is where both can happen.
            </p>
          </div>
        </header>

        <section
          className="lab-section lab-section--cream"
          aria-label="The Lab"
        >
          <div className="lab-wrap">
            <p className="lab-kicker lab-reveal">The Lab</p>
            <h2 className="lab-section-title lab-reveal lab-reveal--d1">
              LUTHOR Lab
            </h2>
            <p className="lab-hero-lede lab-reveal lab-reveal--d2">
              LUTHOR Lab is an independent digital lab creating focused apps and AI-powered tools for real-world problems.
            </p>
            <p className="lab-hero-lede lab-reveal lab-reveal--d3">
              From focused digital tools and small experiments to everyday consumer apps, each project starts with a simple idea: make something useful, clear and thoughtfully designed.
            </p>
          </div>
        </section>

        <section
          className="lab-section lab-section--pad-top"
          aria-label="Lab products"
        >
          <div className="lab-wrap">
            <p className="lab-kicker lab-reveal">What&apos;s on the bench</p>
            <h2 className="lab-section-title lab-reveal lab-reveal--d1">
              Lab products.
            </h2>
            <div className="lab-cards">
              <Link
                href="/riskpro"
                className="lab-card lab-card--riskpro lab-reveal lab-reveal--d1"
                aria-labelledby="card-riskpro"
              >
                <span className="lab-status lab-status--live">Live</span>
                <h3 id="card-riskpro" className="lab-card-name">RiskPRO</h3>
                <p className="lab-card-sub">Risk assessment</p>
                <p>
                  An independent risk read on US/EU stocks and UCITS ETFs —
                  three risk dimensions, a clear verdict, PRIIPs risk class
                  from live market data.
                </p>
                <ProductIcon src="/riskpro/apple-icon.png" variant="rounded" />
              </Link>

              <a
                href="/onde-dallo-stretto"
                className="lab-card lab-card--onde lab-reveal lab-reveal--d2"
                aria-labelledby="card-onde"
              >
                <span className="lab-status lab-status--live">Live</span>
                <h3 id="card-onde" className="lab-card-name">Onde dallo Stretto</h3>
                <p className="lab-card-sub">The radio from home</p>
                <p>
                  An Italian radio app that works like a real car radio — you
                  turn through the FM dial and pick up the local stations you
                  would receive driving between Sicily and Calabria.
                </p>
                <ProductIcon src="/lab/onde-icon.png" variant="outlined" />
              </a>

              <a
                href="https://imeditazione.com"
                rel="noreferrer"
                className="lab-card lab-card--imeditazione lab-reveal lab-reveal--d3"
                aria-labelledby="card-imeditazione"
              >
                <span className="lab-status lab-status--live">Live</span>
                <h3 id="card-imeditazione" className="lab-card-name">iMeditazione</h3>
                <p className="lab-card-sub">Guided meditation in Italian</p>
                <p>
                  Discover guided meditations in Italian and take a moment for
                  yourself. A simple, free app for your daily meditation practice,
                  with no account required.
                </p>
                <ProductIcon src="/lab/imeditazione-icon.png" variant="rounded" />
              </a>

              <a
                href="/folio/"
                className="lab-card lab-card--folio lab-reveal lab-reveal--d4"
                aria-labelledby="card-folio"
              >
                <span className="lab-status lab-status--live">Live</span>
                <h3 id="card-folio" className="lab-card-name">Folio</h3>
                <p className="lab-card-sub">CV &amp; Cover Letter Builder</p>
                <p>
                  Build your CV and cover letter with 16 professional templates.
                  Work offline and download free PDFs on your device. No account
                  needed.
                </p>
                <ProductIcon src="/folio/icon-192.png" />
              </a>
            </div>
          </div>
        </section>

        <section id="join" className="lab-join" aria-label="Join the Lab">
          <div className="lab-wrap lab-join-inner">
            <p className="lab-kicker lab-kicker--join lab-reveal">
              Join the Lab
            </p>
            <h2 className="lab-reveal lab-reveal--d1">
              Try what we ship. Tell us where it&apos;s wrong.
            </h2>
            <p className="lab-join-lede lab-reveal lab-reveal--d2">
              Lab products grow through their pilots. Anyone who wants to try
              the apps and help shape what comes next is welcome — use what we
              ship and send us your feedback.
            </p>
            <div className="lab-hero-cta lab-reveal lab-reveal--d3">
              <a
                href={`mailto:${LAB_CONTACT_EMAIL}?subject=LUTHOR%20Lab%20—%20pilot`}
                className="lab-btn lab-btn--cream"
              >
                Write to the Lab
              </a>
            </div>
            <p className="lab-join-contact lab-reveal lab-reveal--d3">
              Or simply write to us at{" "}
              <a href={`mailto:${LAB_CONTACT_EMAIL}`}>{LAB_CONTACT_EMAIL}</a>
            </p>
          </div>
        </section>
      </main>

      <LabFooter
        share={
          <PageShare
            showLabel
            label="Share LUTHOR Lab"
            copied="Copied"
            title="LUTHOR Lab"
            text={HOME_DESCRIPTION}
            url={HOME_URL}
          />
        }
      />
    </div>
  );
}
