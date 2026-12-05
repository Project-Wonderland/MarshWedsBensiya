import type { Ref } from "react";
import styles from "./envelope.module.css";

type PressIndicatorProps = {
  wrapRef: Ref<HTMLDivElement>;
  bobRef: Ref<HTMLDivElement>;
};

/** Small up-arrow with "PRESS HERE". The inner element is the one that gently bobs. */
export default function PressIndicator({ wrapRef, bobRef }: PressIndicatorProps) {
  return (
    <div ref={wrapRef} className={styles.indicator} aria-hidden="true">
      <div ref={bobRef} className={styles.indicatorBob}>
        <svg viewBox="0 0 16 22" width="12" height="17" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 20V3" />
          <path d="M2.5 8.5 8 3l5.5 5.5" />
        </svg>
        <span>Press here</span>
      </div>
    </div>
  );
}
