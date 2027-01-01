import PageShare, { type ShareMessage } from "./PageShare";

function VoiceWave() {
  return (
    <svg className="lab-share-art" aria-hidden="true" fill="none">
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
        <mask id="voice-fade">
          <rect width="100%" height="100%" fill="url(#nonna-fade)" />
        </mask>
      </defs>
      <rect width="100%" height="100%" fill="url(#nonna-voice)" mask="url(#voice-fade)" />
    </svg>
  );
}

function RadioDial() {
  return (
    <svg className="lab-share-art" aria-hidden="true" fill="none">
      <defs>
        <pattern id="dial-ticks" width="48" height="26" patternUnits="userSpaceOnUse">
          <path stroke="currentColor" strokeWidth="1.5" d="M2 4v18M8 10v6m6-6v6m6-6v6m6-9v12m6-9v6m6-6v6m6-6v6" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#dial-ticks)" opacity=".55" />
      <svg x="50%" width="10" height="26">
        <path fill="currentColor" d="M0 0h10L6 6v20H4V6Z" />
      </svg>
    </svg>
  );
}

function Sparkline() {
  return (
    <svg className="lab-share-art" aria-hidden="true" fill="none">
      <defs>
        <pattern id="chart-line" width="126" height="26" patternUnits="userSpaceOnUse">
          <path
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
            d="M-1 16l11-3 9 6 13-11 8 4 11-9 12 16 7-5 8 9 15-15 12 7 11-6 10 7 2-.5"
          />
          <circle cx="51" cy="3" r="2.7" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#chart-line)" />
    </svg>
  );
}

const artwork = { voice: VoiceWave, radio: RadioDial, chart: Sparkline };

type Props = {
  heading: string;
  message: ShareMessage;
  art: keyof typeof artwork;
};

export default function ShareInvite({ heading, message, art }: Props) {
  const Art = artwork[art];
  return (
    <section
      className={art === "voice" ? "lab-share-invite nonna-invite" : "lab-share-invite"}
      aria-labelledby="share-heading"
    >
      <h2 id="share-heading">
        {heading}
        <Art />
      </h2>
      <PageShare {...message} showLabel />
    </section>
  );
}
