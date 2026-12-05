// Vector artwork for the envelope. Colours come from the site palette in globals.css:
// emerald #0D261A / #132E22 / #1B3D2F / #265542 and the cream card #FAF7F2.
//
// The shapes use preserveAspectRatio="none" so the envelope can fill any screen, from a tall
// phone to a wide monitor. Strokes use non-scaling-stroke so fold lines stay crisp, and the
// paper grain is a separate CSS overlay (see .paper in envelope.module.css) so it never stretches.

/** Shared SVG filters and gradients, referenced by id from the other inline SVGs. */
export function EnvelopeDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
      <defs>
        {/* Fine paper grain for the cream card */}
        <filter id="envGrain" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="7" result="n" />
          <feColorMatrix in="n" type="saturate" values="0" />
        </filter>
        <filter id="envFlapShadow" x="-6%" y="-6%" width="112%" height="130%">
          <feDropShadow dx="0" dy="7" stdDeviation="6" floodColor="#04100A" floodOpacity="0.55" />
        </filter>
        <filter id="envFoldShadow" x="-5%" y="-8%" width="110%" height="116%">
          <feDropShadow dx="0" dy="-2" stdDeviation="2.4" floodColor="#04100A" floodOpacity="0.55" />
        </filter>

        {/* Side flaps (light from the top-left) */}
        <linearGradient id="envLeft" x1="0" y1="0" x2="1" y2="0.55">
          <stop offset="0" stopColor="#24503E" />
          <stop offset="1" stopColor="#173A2C" />
        </linearGradient>
        <linearGradient id="envRight" x1="1" y1="0" x2="0" y2="0.55">
          <stop offset="0" stopColor="#1B4231" />
          <stop offset="1" stopColor="#112F23" />
        </linearGradient>
        {/* Bottom flap */}
        <linearGradient id="envBottom" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2B5C47" />
          <stop offset="0.55" stopColor="#1F4838" />
          <stop offset="1" stopColor="#1B3D2F" />
        </linearGradient>
        {/* Back of the envelope, seen through the opening */}
        <linearGradient id="envBack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#081711" />
          <stop offset="1" stopColor="#0D261A" />
        </linearGradient>
        {/* Top flap: outer face (lit) and inner lining */}
        <linearGradient id="envFlapOuter" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2F654E" />
          <stop offset="0.6" stopColor="#245640" />
          <stop offset="1" stopColor="#1B3D2F" />
        </linearGradient>
        <linearGradient id="envFlapInner" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#0B2217" />
          <stop offset="1" stopColor="#12301F" />
        </linearGradient>
        <radialGradient id="envFlapSheen" cx="30%" cy="10%" r="80%">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.10" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

/** Inside of the envelope: visible through the open top. */
export function EnvelopeBack() {
  return (
    <svg viewBox="0 0 700 476" preserveAspectRatio="none" width="100%" height="100%" style={{ display: "block" }}>
      <rect width="700" height="476" fill="url(#envBack)" />
    </svg>
  );
}

/** Front of the envelope: two side flaps and the bottom flap, folded over each other. */
export function EnvelopePocket() {
  return (
    <svg
      viewBox="0 0 700 476"
      preserveAspectRatio="none"
      width="100%"
      height="100%"
      style={{ display: "block", overflow: "visible" }}
    >
      <polygon points="700,0 348,254 700,476" fill="url(#envRight)" />
      <polygon points="0,0 352,254 0,476" fill="url(#envLeft)" />
      <g filter="url(#envFoldShadow)">
        <polygon points="0,476 350,232 700,476" fill="url(#envBottom)" />
      </g>

      {/* Fold edges: a lit crest on each fold */}
      <polyline points="0,476 350,232 700,476" fill="none" stroke="#5E9A80" strokeOpacity="0.55" strokeWidth="1.3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      <polyline points="0,0 352,254" fill="none" stroke="#4C8870" strokeOpacity="0.35" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      <polyline points="700,0 348,254" fill="none" stroke="#3B6E58" strokeOpacity="0.3" strokeWidth="1" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Outer face of the closed top flap. */
export function FlapOuter() {
  return (
    <svg
      viewBox="0 0 700 292"
      preserveAspectRatio="none"
      width="100%"
      height="100%"
      style={{ display: "block", overflow: "visible" }}
    >
      <g filter="url(#envFlapShadow)">
        <polygon points="0,0 700,0 350,290" fill="url(#envFlapOuter)" />
      </g>
      <polygon points="0,0 700,0 350,290" fill="url(#envFlapSheen)" />
      <polyline points="0,0 350,290 700,0" fill="none" stroke="#6AA88B" strokeOpacity="0.6" strokeWidth="1.4" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Lining of the top flap, drawn apex-up because it is flipped twice on its way open. */
export function FlapInner() {
  return (
    <svg
      viewBox="0 0 700 292"
      preserveAspectRatio="none"
      width="100%"
      height="100%"
      style={{ display: "block", overflow: "visible" }}
    >
      <polygon points="0,292 700,292 350,2" fill="url(#envFlapInner)" />
      <polyline points="0,292 350,2 700,292" fill="none" stroke="#3A7058" strokeOpacity="0.5" strokeWidth="1.2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Subtle grain over the cream card so it reads as paper, not a flat panel. */
export function CardGrain({ className }: { className?: string }) {
  return (
    <svg className={className} width="100%" height="100%" aria-hidden="true">
      <rect width="100%" height="100%" filter="url(#envGrain)" />
    </svg>
  );
}
