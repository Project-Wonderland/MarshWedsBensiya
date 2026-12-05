"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { INVITATION_OPEN_EVENT } from "@/lib/envelope";
import {
  CardGrain,
  EnvelopeBack,
  EnvelopeDefs,
  EnvelopePocket,
  FlapInner,
  FlapOuter,
} from "./EnvelopeArt";
import PressIndicator from "./PressIndicator";
import WaxSeal from "./WaxSeal";
import styles from "./envelope.module.css";

// Card geometry, as fractions of the envelope's height (H) and width (W).
const CARD = { top: 0.1, h: 0.86, w: 0.9 };
const RISE = 1.0; // card travels up this far so its bottom clears the pocket
const FORWARD = 0.62; // then comes back down this far, in front of the envelope
const CARD_ZOOM = 1.16;

function lockScroll(locked: boolean) {
  const html = document.documentElement;
  html.style.overflow = locked ? "hidden" : "";
  html.style.overscrollBehavior = locked ? "none" : "";
  document.body.style.overflow = locked ? "hidden" : "";
}

const OPEN_ASPECT = 1.47; // an envelope's natural width : height once it is pulled back

/**
 * The envelope fills the screen when closed. To open it we "pull the camera back" and, on tall
 * phones, reshape it toward a natural landscape envelope: the whole scene (envelope + card) is
 * scaled (sx, sy) and shifted so the composition stays centred and on screen.
 */
function geometry(scene: HTMLElement) {
  const W = Math.max(scene.offsetWidth, 1);
  const H = Math.max(scene.offsetHeight, 1);
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  // Largest envelope that still fits when the card is fully out (the tallest moment)...
  const tallest = 1 - (CARD.top - RISE); // composition height, in envelope heights
  const widest = CARD.w * CARD_ZOOM; // card width at the foreground step, in envelope widths
  const openH = Math.min(
    (vh * 0.9) / tallest,
    (vw * 0.96) / (widest * OPEN_ASPECT),
  );
  const sy = Math.min(1, openH / H);
  const sx = Math.min(1, (openH * OPEN_ASPECT) / W);

  // Vertical shift that centres a composition spanning [top, bottom] (in px, envelope-local).
  const centreY = (top: number, bottom: number) => (H * 0.5 - (top + bottom) / 2) * sy;

  const forwardTop = (CARD.top + CARD.h / 2 - FORWARD - (CARD.h * CARD_ZOOM) / 2) * H;
  const yFlapOpen = centreY(-0.61 * H, H);
  const yCardOut = centreY((CARD.top - RISE) * H, H);
  const yForward = centreY(forwardTop, H);

  // Where the card must end up so it covers the whole viewport.
  const cardCentreOffset = (CARD.top + CARD.h / 2 - 0.5) * H;
  const coverY = -yForward / sy - cardCentreOffset;
  const coverScale = Math.max(vw / (CARD.w * W * sx), vh / (CARD.h * H * sy)) * 1.06;

  return { H, sx, sy, yFlapOpen, yCardOut, yForward, coverY, coverScale };
}

export default function EnvelopeIntro() {
  const [done, setDone] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const hairRef = useRef<HTMLDivElement>(null);
  const pocketRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLButtonElement>(null);
  const sealShadowRef = useRef<HTMLSpanElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const bobRef = useRef<HTMLDivElement>(null);

  const ctxRef = useRef<gsap.Context | null>(null);
  const bobTweenRef = useRef<gsap.core.Tween | null>(null);
  const startedRef = useRef(false);

  // The envelope is shown on every load. Nothing here opens it: only a click on the seal does.
  useEffect(() => {
    if (done) return;

    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    lockScroll(true);
    window.scrollTo({ top: 0, behavior: "instant" });

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      // Gentle, continuous bob: ~10px, sine ease-in-out, arrow and text together.
      if (!reduced && bobRef.current) {
        bobTweenRef.current = gsap.to(bobRef.current, {
          y: -10,
          duration: 1.15,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      }
    });
    ctxRef.current = ctx;

    return () => {
      ctx.revert();
      ctxRef.current = null;
      lockScroll(false);
      window.history.scrollRestoration = previousRestoration;
    };
  }, [done]);

  const handOverToInvitation = () => {
    lockScroll(false);
    if (rootRef.current) rootRef.current.style.pointerEvents = "none";
  };

  const handleOpen = () => {
    if (startedRef.current) return;
    startedRef.current = true;

    // Music starts right here: the click is the user gesture browsers require.
    window.dispatchEvent(new Event(INVITATION_OPEN_EVENT));

    const ctx = ctxRef.current;
    const scene = sceneRef.current;
    if (!ctx || !scene) return;

    if (sealRef.current) sealRef.current.style.pointerEvents = "none";
    bobTweenRef.current?.kill();

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      // No 3D: a simple fade into the invitation.
      ctx.add(() => {
        handOverToInvitation();
        gsap.to(rootRef.current, {
          opacity: 0,
          duration: 0.6,
          onComplete: () => setDone(true),
        });
      });
      return;
    }

    ctx.add(() => {
      const g = geometry(scene);
      const { H } = g;

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        onComplete: () => setDone(true),
      });

      tl
        // 1. The seal presses inward
        .to(sealRef.current, { scale: 0.93, duration: 0.18, ease: "power2.out" }, 0)
        .to(sealShadowRef.current, { scale: 0.9, opacity: 0.6, duration: 0.18, ease: "power2.out" }, 0)
        // 2. PRESS HERE disappears
        .to(indicatorRef.current, { autoAlpha: 0, y: 8, duration: 0.45, ease: "power1.out" }, 0.05)
        // 3. The seal releases from the flap: lifts off, then lets go
        .to(sealRef.current, { scale: 1.1, y: -10, duration: 0.38, ease: "power2.out" }, 0.2)
        .to(sealShadowRef.current, { scale: 1.25, opacity: 0.4, y: 12, duration: 0.38, ease: "power2.out" }, 0.2)
        .to(sealRef.current, { y: 20, scale: 0.97, rotation: 5, autoAlpha: 0, duration: 0.6, ease: "power2.in" }, 0.62)
        // 4. The flap rotates backwards in 3D (it drops behind the card halfway) while the view pulls back
        .to(flapRef.current, { rotationX: 180, duration: 1.15, ease: "power2.inOut" }, 0.85)
        .set(flapRef.current, { zIndex: 1 }, 0.85 + 0.575)
        .to(scene, { y: g.yFlapOpen, scaleX: g.sx, scaleY: g.sy, duration: 1.3 }, 0.85)
        // 5-6. The card slides up out of the envelope
        .to(cardRef.current, { y: -RISE * H, duration: 1.4, ease: "power3.inOut" }, 1.9)
        .to(scene, { y: g.yCardOut, duration: 1.4, ease: "power3.inOut" }, 1.9)
        // 7. It moves to the foreground, overlapping the envelope
        .set(cardRef.current, { zIndex: 8 }, 3.25)
        .to(
          cardRef.current,
          {
            y: -FORWARD * H,
            scale: CARD_ZOOM,
            boxShadow: "0 2px 3px rgba(13,38,26,0.22), 0 22px 40px -12px rgba(13,38,26,0.45)",
            duration: 0.9,
          },
          3.3,
        )
        .to(scene, { y: g.yForward, duration: 0.9 }, 3.3)
        // 8. The card opens up into the page: the start of the invitation is revealed
        .to(
          cardRef.current,
          { y: g.coverY, scale: g.coverScale, duration: 1.1, ease: "power2.inOut" },
          4.1,
        )
        .to(hairRef.current, { opacity: 0, duration: 0.4 }, 4.1)
        .to(
          [backRef.current, pocketRef.current, flapRef.current],
          { y: H * 0.35, duration: 1.1, ease: "power1.in" },
          4.1,
        )
        .call(handOverToInvitation, [], 4.8)
        .to(rootRef.current, { opacity: 0, duration: 0.7, ease: "power1.inOut" }, 4.8);
    });
  };

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className={styles.overlay}
      role="dialog"
      aria-label="Wedding invitation envelope"
    >
      <EnvelopeDefs />
      <div ref={sceneRef} className={styles.scene}>
        <div ref={backRef} className={styles.back}>
          <EnvelopeBack />
        </div>

        <div ref={cardRef} className={styles.card}>
          <CardGrain className={styles.cardGrain} />
          <div ref={hairRef} className={styles.cardHair} />
        </div>

        <div ref={pocketRef} className={styles.pocket}>
          <EnvelopePocket />
          <div className={styles.paper} />
        </div>

        <div ref={flapRef} className={styles.flap}>
          <div className={styles.face}>
            <FlapOuter />
            <div className={`${styles.paper} ${styles.flapPaper}`} />
          </div>
          <div className={`${styles.face} ${styles.faceInner}`}>
            <FlapInner />
            <div className={`${styles.paper} ${styles.flapPaperInner}`} />
          </div>
        </div>

        <WaxSeal onOpen={handleOpen} sealRef={sealRef} shadowRef={sealShadowRef} />
        <PressIndicator wrapRef={indicatorRef} bobRef={bobRef} />
      </div>
    </div>
  );
}
