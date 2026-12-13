import type { Ref } from "react";
import styles from "./envelope.module.css";

type WaxSealProps = {
  onOpen: () => void;
  sealRef: Ref<HTMLButtonElement>;
  shadowRef: Ref<HTMLSpanElement>;
};

/**
 * Tactile hand-poured antique gold wax seal with deeply stamped A | B monogram.
 * Combines a studio macro-photographed poured wax seal with razor-sharp recessed
 * vector typography calibrated to match the physical wax lighting and depth.
 */
export default function WaxSeal({ onOpen, sealRef, shadowRef }: WaxSealProps) {
  return (
    <button
      ref={sealRef}
      type="button"
      onClick={onOpen}
      aria-label="Open the invitation"
      className={styles.seal}
    >
      {/* Realistic contact & ambient shadow cast onto the paper flap beneath the wax */}
      <span ref={shadowRef} className={styles.sealShadow} aria-hidden="true" />

      {/* Studio-photographed hand-poured molten gold wax seal (transparent RGBA PNG) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/wax-seal.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        referrerPolicy="no-referrer"
        className={styles.sealImage}
      />

      {/* Physically debossed A | B initials stamped into the recessed wax center */}
      <svg
        viewBox="0 0 200 200"
        width="100%"
        height="100%"
        className={styles.sealMonogram}
        style={{ display: "block", overflow: "visible", pointerEvents: "none" }}
        aria-hidden="true"
      >
        <defs>
          {/* Warm pressed antique-wax recess gradient matching upper-left studio light */}
          <linearGradient id="waxDebossInk" x1="0.15" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stopColor="#6B4D1E" />
            <stop offset="48%" stopColor="#85632C" />
            <stop offset="100%" stopColor="#9A763B" />
          </linearGradient>
        </defs>

        <g className="font-serif" fontSize="42" fontWeight="500" textAnchor="middle">
          {/* Lower-right sunlit rim highlight along the recessed letter edge */}
          <g fill="#FFF3D4" fillOpacity="0.62" transform="translate(1.1 1.35)">
            <text x="72" y="114">A</text>
            <text x="128" y="114">B</text>
            <rect x="99.1" y="83" width="1.8" height="34" rx="0.9" />
          </g>

          {/* Upper-left deep pressed cavity shadow inside the wax impression */}
          <g fill="#422D0D" fillOpacity="0.48" transform="translate(-0.75 -0.85)">
            <text x="72" y="114">A</text>
            <text x="128" y="114">B</text>
            <rect x="99.1" y="83" width="1.8" height="34" rx="0.9" />
          </g>

          {/* Recessed antique bronze-gold stamped core */}
          <g fill="url(#waxDebossInk)" fillOpacity="0.88">
            <text x="72" y="114">A</text>
            <text x="128" y="114">B</text>
            <rect x="99.1" y="83" width="1.8" height="34" rx="0.9" />
          </g>
        </g>
      </svg>
    </button>
  );
}
