import { SHOW_FLORAL_ART } from "@/lib/features";
import styles from "./envelope.module.css";

// Luxury smooth velvety emerald wedding envelope adorned with cream & gold magnolia florals
// (from /assets/aistudio/HD09_84f1a735.jpg) and fine double cream-and-gold foil borders.

/** Shared SVG foil gradients for the envelope's cream and champagne-gold borders. */
export function EnvelopeDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
      <defs>
        {/* Brushed champagne-gold foil gradient */}
        <linearGradient id="luxGoldFoil" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F8EACA" />
          <stop offset="28%" stopColor="#DFBE74" />
          <stop offset="56%" stopColor="#B89040" />
          <stop offset="82%" stopColor="#E9CE8B" />
          <stop offset="100%" stopColor="#FAF0D4" />
        </linearGradient>

        {/* Warm cream-ivory silk hairline gradient */}
        <linearGradient id="luxCreamTrim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFBF0" stopOpacity="0.82" />
          <stop offset="50%" stopColor="#F2E4C6" stopOpacity="0.64" />
          <stop offset="100%" stopColor="#FFF8E8" stopOpacity="0.8" />
        </linearGradient>

        {/* Subtle inner liner gold gradient */}
        <linearGradient id="envInnerAccent" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5E5BD" stopOpacity="0.72" />
          <stop offset="50%" stopColor="#CFA757" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#F5E5BD" stopOpacity="0.72" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Deep smooth velvety emerald interior cavity of the envelope, visible once the flap opens. */
export function EnvelopeBack() {
  return <div className={styles.backPaper} aria-hidden="true" />;
}

/**
 * Front pocket of the envelope: smooth matte emerald wings accented with the cream & gold
 * magnolia floral design and fine cream-and-gold double borders.
 */
export function EnvelopePocket() {
  return (
    <div className={styles.pocketStage} aria-hidden="true">
      {/* Right folded smooth velvet wing with cream & gold magnolia floral accent */}
      <div className={styles.wingRight}>
        {SHOW_FLORAL_ART && <div className={styles.floralRight} />}
      </div>

      {/* Left folded smooth velvet wing with lush cream & gold magnolia bouquet */}
      <div className={styles.wingLeft}>
        {SHOW_FLORAL_ART && <div className={styles.floralLeft} />}
      </div>

      {/* Soft realistic cast shadow directly beneath the overlapping bottom fold */}
      <div className={styles.bottomFoldShadow} />

      {/* Overlapping bottom smooth velvet pocket flap */}
      <div className={styles.wingBottom} />

      {/* Luxury Cream & Gold foil borders framing the outer envelope and V-pocket creases */}
      <svg
        viewBox="0 0 700 476"
        preserveAspectRatio="none"
        width="100%"
        height="100%"
        className={styles.creaseLines}
      >
        {/* Subtle fold crease shadows along tucked side seams */}
        <polyline
          points="0,0 352,238"
          fill="none"
          stroke="#0A1809"
          strokeOpacity="0.46"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
        <polyline
          points="700,0 348,238"
          fill="none"
          stroke="#081407"
          strokeOpacity="0.5"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />

        {/* Bottom pocket V-rim: gold foil edge + warm cream inner hairline */}
        <polyline
          points="0,476 350,228 700,476"
          fill="none"
          stroke="url(#luxGoldFoil)"
          strokeOpacity="0.72"
          strokeWidth="1.35"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <polyline
          points="14,474 350,236 686,474"
          fill="none"
          stroke="url(#luxCreamTrim)"
          strokeOpacity="0.55"
          strokeWidth="0.85"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />

        {/* Outer luxury perimeter frame: champagne-gold outer + fine cream inner border */}
        <rect
          x="10"
          y="9"
          width="680"
          height="458"
          fill="none"
          stroke="url(#luxGoldFoil)"
          strokeOpacity="0.72"
          strokeWidth="1.35"
          vectorEffect="non-scaling-stroke"
        />
        <rect
          x="16"
          y="14"
          width="668"
          height="448"
          fill="none"
          stroke="url(#luxCreamTrim)"
          strokeOpacity="0.62"
          strokeWidth="0.9"
          vectorEffect="non-scaling-stroke"
        />

        {/* Delicate architectural corner notches in gold at all four envelope corners */}
        <path
          d="M10,28 L26,28 L26,9 M690,28 L674,28 L674,9 M10,448 L26,448 L26,467 M690,448 L674,448 L674,467"
          fill="none"
          stroke="url(#luxGoldFoil)"
          strokeOpacity="0.78"
          strokeWidth="1.15"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

/**
 * Outer face of the smooth emerald triangular top flap with gilded cream-and-gold
 * double ornamental border.
 */
export function FlapOuter() {
  return (
    <div className={styles.flapOuterWrap} aria-hidden="true">
      <div className={styles.flapOuterPaper} />

      {/* Bespoke Cream & Gold foil border following the triangular flap */}
      <svg
        viewBox="0 0 700 292"
        preserveAspectRatio="none"
        width="100%"
        height="100%"
        className={styles.creaseLines}
      >
        {/* Crisp gilded foil cut edge along the flap V */}
        <polyline
          points="0,0 350,290 700,0"
          fill="none"
          stroke="url(#luxGoldFoil)"
          strokeOpacity="0.88"
          strokeWidth="1.65"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        {/* Parallel inner champagne-gold inset line */}
        <polyline
          points="18,6 350,276 682,6"
          fill="none"
          stroke="url(#luxGoldFoil)"
          strokeOpacity="0.64"
          strokeWidth="1.1"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        {/* Delicate warm cream silk hairline inside the gold frame */}
        <polyline
          points="27,9 350,268 673,9"
          fill="none"
          stroke="url(#luxCreamTrim)"
          strokeOpacity="0.72"
          strokeWidth="0.9"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        {/* Subtle top border bar uniting the triangular flap border */}
        <line
          x1="18"
          y1="6"
          x2="682"
          y2="6"
          stroke="url(#luxGoldFoil)"
          strokeOpacity="0.52"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

/** Opulent Cream & Gold Magnolia floral lining inside the top flap, revealed as it opens. */
export function FlapInner() {
  return (
    <div className={styles.flapInnerWrap} aria-hidden="true">
      <div className={styles.flapInnerPaper}>
        {SHOW_FLORAL_ART && <div className={styles.flapInnerFloral} />}
      </div>
      <svg
        viewBox="0 0 700 292"
        preserveAspectRatio="none"
        width="100%"
        height="100%"
        className={styles.creaseLines}
      >
        <polyline
          points="0,292 350,2 700,292"
          fill="none"
          stroke="url(#luxGoldFoil)"
          strokeOpacity="0.78"
          strokeWidth="1.4"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <polygon
          points="26,282 674,282 350,20"
          fill="none"
          stroke="url(#luxCreamTrim)"
          strokeOpacity="0.65"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

/** Smooth silky warm cream-ivory luxury cardstock sheen over the emerging invitation card. */
export function CardGrain({ className }: { className?: string }) {
  return <div className={`${styles.ivoryPaper} ${className ?? ""}`} aria-hidden="true" />;
}
