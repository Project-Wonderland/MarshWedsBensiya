import type { Ref } from "react";
import styles from "./envelope.module.css";

type PressIndicatorProps = {
  wrapRef: Ref<HTMLDivElement>;
  bobRef: Ref<HTMLDivElement>;
  onOpen?: () => void;
};

/** Small gilded up-arrow with "Press here". The inner element is the one that gently bobs. */
export default function PressIndicator({ wrapRef, bobRef, onOpen }: PressIndicatorProps) {
  return (
    <div ref={wrapRef} className={styles.indicator} onClick={onOpen} aria-hidden="true">
      <div ref={bobRef} className={styles.indicatorBob}>
        <svg
          viewBox="0 0 18 24"
          width="13"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 21V3.5" />
          <path d="M3.5 9 9 3.5 14.5 9" />
          <circle cx="9" cy="21" r="1.2" fill="currentColor" stroke="none" />
        </svg>
        <span>Press here</span>
      </div>
    </div>
  );
}
