import type { Ref } from "react";
import styles from "./envelope.module.css";

type WaxSealProps = {
  onOpen: () => void;
  sealRef: Ref<HTMLButtonElement>;
  shadowRef: Ref<HTMLSpanElement>;
};

// Lobes that make the wax edge look hand-poured rather than a perfect circle.
// Coordinates are rounded so server and client render identical markup (no hydration mismatch).
const LOBES = [
  { a: 12, r: 86, s: 11 },
  { a: 74, r: 85, s: 10 },
  { a: 131, r: 87, s: 12 },
  { a: 196, r: 85, s: 11 },
  { a: 247, r: 86, s: 12 },
  { a: 311, r: 85, s: 10 },
].map((l) => ({
  a: l.a,
  s: l.s,
  x: Number((100 + l.r * Math.cos((l.a * Math.PI) / 180) * 0.97).toFixed(2)),
  y: Number((100 + l.r * Math.sin((l.a * Math.PI) / 180) * 0.97).toFixed(2)),
}));

export default function WaxSeal({ onOpen, sealRef, shadowRef }: WaxSealProps) {
  return (
    <button
      ref={sealRef}
      type="button"
      onClick={onOpen}
      aria-label="Open the invitation"
      className={styles.seal}
    >
      <span ref={shadowRef} className={styles.sealShadow} aria-hidden="true" />

      <svg viewBox="0 0 200 200" width="100%" height="100%" style={{ display: "block", overflow: "visible" }} aria-hidden="true">
        <defs>
          {/* One gradient in seal coordinates, shared by the body and the edge lobes */}
          <radialGradient id="sealBody" gradientUnits="userSpaceOnUse" cx="76" cy="68" r="150">
            <stop offset="0" stopColor="#F6E7B8" />
            <stop offset="0.3" stopColor="#E5CD8B" />
            <stop offset="0.62" stopColor="#D2AE62" />
            <stop offset="0.85" stopColor="#C5A059" />
            <stop offset="1" stopColor="#AA8440" />
          </radialGradient>
          <radialGradient id="sealVignette" cx="50%" cy="50%" r="50%">
            <stop offset="0.78" stopColor="#8C6826" stopOpacity="0" />
            <stop offset="1" stopColor="#8C6826" stopOpacity="0.3" />
          </radialGradient>
          <linearGradient id="sealRimHi" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFF2D6" />
            <stop offset="0.35" stopColor="#E5CD8B" />
            <stop offset="0.7" stopColor="#AA8440" />
            <stop offset="1" stopColor="#7A571E" />
          </linearGradient>
          <linearGradient id="sealRimLo" x1="1" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#F4E3B0" stopOpacity="0.9" />
            <stop offset="0.5" stopColor="#C5A059" stopOpacity="0.2" />
            <stop offset="1" stopColor="#6E4E18" stopOpacity="0.85" />
          </linearGradient>
          <radialGradient id="sealField" cx="60%" cy="66%" r="78%">
            <stop offset="0" stopColor="#DDBF74" />
            <stop offset="0.55" stopColor="#C5A059" />
            <stop offset="1" stopColor="#AA8440" />
          </radialGradient>
          <linearGradient id="sealInk" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7A571E" />
            <stop offset="1" stopColor="#8C6826" />
          </linearGradient>
          <radialGradient id="sealSheen" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.5" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>

          {/* Irregular poured edge */}
          <filter id="sealEdge" x="-12%" y="-12%" width="124%" height="124%">
            <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="4" result="t" />
            <feDisplacementMap in="SourceGraphic" in2="t" scale="9" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          {/* Wax surface: tiny pits and ripples */}
          <filter id="sealWaxTex" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="11" result="noise" />
            <feDiffuseLighting in="noise" surfaceScale="0.9" diffuseConstant="1.3" lightingColor="#ffffff" result="light">
              <feDistantLight azimuth="225" elevation="62" />
            </feDiffuseLighting>
            <feComposite in="light" in2="SourceGraphic" operator="in" result="lightIn" />
            <feBlend in="SourceGraphic" in2="lightIn" mode="multiply" />
          </filter>
          {/* Raised edges catch the light, with a soft cast shadow */}
          <filter id="sealEmboss" x="-12%" y="-12%" width="124%" height="124%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="1.4" result="b" />
            <feSpecularLighting in="b" surfaceScale="3.2" specularConstant="0.9" specularExponent="22" lightingColor="#FFF6DC" result="spec">
              <feDistantLight azimuth="225" elevation="48" />
            </feSpecularLighting>
            <feComposite in="spec" in2="SourceAlpha" operator="in" result="specIn" />
            <feDropShadow in="SourceGraphic" dx="1.2" dy="1.8" stdDeviation="1.4" floodColor="#5A3F12" floodOpacity="0.55" result="sh" />
            <feMerge>
              <feMergeNode in="sh" />
              <feMergeNode in="specIn" />
            </feMerge>
          </filter>
        </defs>

        {/* Poured wax body */}
        <g filter="url(#sealEdge)">
          <g filter="url(#sealWaxTex)">
            <circle cx="100" cy="100" r="88" fill="url(#sealBody)" />
            {LOBES.map((l) => (
              <circle key={l.a} cx={l.x} cy={l.y} r={l.s} fill="url(#sealBody)" />
            ))}
          </g>
        </g>
        <circle cx="100" cy="100" r="90" fill="url(#sealVignette)" />

        {/* Raised circular border */}
        <circle cx="100" cy="100" r="68" fill="none" stroke="url(#sealRimHi)" strokeWidth="7" filter="url(#sealEmboss)" />
        <circle cx="100" cy="100" r="60" fill="none" stroke="#7A571E" strokeOpacity="0.5" strokeWidth="1.1" />

        {/* Recessed centre field */}
        <circle cx="100" cy="100" r="57" fill="url(#sealField)" />
        <circle cx="100" cy="100" r="57" fill="none" stroke="url(#sealRimLo)" strokeWidth="2.6" />

        {/* Engraved initials: a lit lower edge under darker ink reads as carved into the wax */}
        <g className="font-serif" fontSize="56" fontWeight="500" textAnchor="middle">
          <g fill="#FFF2D6" fillOpacity="0.7" transform="translate(0.9 1.3)">
            <text x="68" y="117">A</text>
            <text x="132" y="117">B</text>
            <rect x="98.9" y="82" width="2.4" height="42" rx="1.2" />
          </g>
          <g fill="url(#sealInk)">
            <text x="68" y="117">A</text>
            <text x="132" y="117">B</text>
            <rect x="98.9" y="82" width="2.4" height="42" rx="1.2" />
          </g>
        </g>

        {/* Soft specular sheen */}
        <ellipse cx="66" cy="50" rx="38" ry="18" fill="url(#sealSheen)" transform="rotate(-32 66 50)" />
      </svg>
    </button>
  );
}
