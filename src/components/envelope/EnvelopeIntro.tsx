"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { computeEnvelopeFloralCompY, INVITATION_OPEN_EVENT } from "@/lib/envelope";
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

const emptySubscribe = () => () => {};
const getAutostart = () =>
  typeof window !== "undefined" &&
  new URLSearchParams(window.location.search).get("autostart") === "1";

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
 * Computes responsive scale and vertical centring so the envelope, flap, and rising
 * invitation card remain balanced and expand seamlessly to fill any viewport.
 */
function geometry(scene: HTMLElement) {
  const W = Math.max(scene.offsetWidth, 1);
  const H = Math.max(scene.offsetHeight, 1);
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  const rect = scene.getBoundingClientRect();
  const sceneCenterOffset = rect.height > 0 ? rect.top + rect.height / 2 - vh / 2 : 0;

  const tallest = 1 - (CARD.top - RISE);
  const widest = CARD.w * CARD_ZOOM;
  const openH = Math.min(
    (vh * 0.9) / tallest,
    (vw * 0.96) / (widest * OPEN_ASPECT),
  );
  // Pull full-bleed viewport envelope back into natural envelope proportions as it opens
  const sy = Math.min(1, openH / H);
  const sx = Math.min(1, (openH * OPEN_ASPECT) / W);

  const centreY = (top: number, bottom: number) =>
    (H * 0.5 - (top + bottom) / 2) * sy - sceneCenterOffset;

  const forwardTop = (CARD.top + CARD.h / 2 - FORWARD - (CARD.h * CARD_ZOOM) / 2) * H;
  const yFlapOpen = centreY(-0.5 * H, H);
  const yCardOut = centreY((CARD.top - RISE) * H, H);
  const yForward = centreY(forwardTop, H);

  const cardCentreOffset = (CARD.top + CARD.h / 2 - 0.5) * H;
  const coverY = -(yForward + sceneCenterOffset) / sy - cardCentreOffset;
  const coverScale = Math.max(vw / (CARD.w * W * sx), vh / (CARD.h * H * sy)) * 1.12;

  return { H, sx, sy, yFlapOpen, yCardOut, yForward, coverY, coverScale };
}

export default function EnvelopeIntro() {
  const [closedByUser, setClosedByUser] = useState(false);
  const autostart = useSyncExternalStore(emptySubscribe, getAutostart, () => false);
  const done = closedByUser || autostart;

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

    let previousRestoration: ScrollRestoration | undefined;
    try {
      previousRestoration = window.history.scrollRestoration;
      window.history.scrollRestoration = "manual";
    } catch {
      // Restricted iframe/history environments may disallow writing scrollRestoration.
    }
    lockScroll(true);
    try {
      window.scrollTo({ top: 0, behavior: "instant" });
    } catch {
      window.scrollTo(0, 0);
    }

    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

    const sceneEl = sceneRef.current;
    return () => {
      ctx.revert();
      ctxRef.current = null;
      sceneEl?.style.removeProperty("--floral-comp-y");
      lockScroll(false);
      if (previousRestoration !== undefined) {
        try {
          window.history.scrollRestoration = previousRestoration;
        } catch {
          // Ignore in restricted iframe/history environments.
        }
      }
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

    const scene = sceneRef.current;
    if (!scene) {
      handOverToInvitation();
      setClosedByUser(true);
      return;
    }

    const ctx = ctxRef.current ?? (ctxRef.current = gsap.context(() => {}));

    if (sealRef.current) sealRef.current.style.pointerEvents = "none";
    if (indicatorRef.current) indicatorRef.current.style.pointerEvents = "none";
    bobTweenRef.current?.kill();

    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    try {
      gsap.ticker?.lagSmoothing?.(0);

      if (reduced) {
        ctx.add(() => {
          handOverToInvitation();
          gsap.to(rootRef.current, {
            opacity: 0,
            duration: 0.6,
            onComplete: () => setClosedByUser(true),
          });
        });
        return;
      }

      ctx.add(() => {
        const g = geometry(scene);
        const { H } = g;

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          onComplete: () => setClosedByUser(true),
        });

        tl
          // 1. The seal presses inward immediately on click
          .to(sealRef.current, { scale: 0.93, duration: 0.14, ease: "power2.out" }, 0)
          .to(sealShadowRef.current, { scale: 0.9, opacity: 0.6, duration: 0.14, ease: "power2.out" }, 0)
          // 2. Press indicator fades away
          .to(indicatorRef.current, { autoAlpha: 0, y: 8, duration: 0.35, ease: "power1.out" }, 0.04)
          // 3. The seal lifts and releases cleanly from the flap
          .to(sealRef.current, { scale: 1.08, y: -10, duration: 0.28, ease: "power2.out" }, 0.15)
          .to(sealShadowRef.current, { scale: 1.22, opacity: 0.36, y: 12, duration: 0.28, ease: "power2.out" }, 0.15)
          .to(sealRef.current, { y: 18, scale: 0.96, rotation: 5, autoAlpha: 0, duration: 0.45, ease: "power2.in" }, 0.44)
          // 4. The flap rotates backwards in 3D while the stage frames the open envelope
          .to(flapRef.current, { rotationX: 180, duration: 1.0, ease: "power2.inOut" }, 0.56)
          .set(flapRef.current, { zIndex: 1 }, 0.56 + 0.5)
          .to(
            scene,
            {
              y: g.yFlapOpen,
              scaleX: g.sx,
              scaleY: g.sy,
              duration: 1.1,
              onUpdate(this: { ratio?: number }) {
                const p = typeof this?.ratio === "number" ? this.ratio : 1;
                const curSx = 1 + (g.sx - 1) * p;
                const curSy = 1 + (g.sy - 1) * p;
                scene.style.setProperty(
                  "--floral-comp-y",
                  computeEnvelopeFloralCompY(curSx, curSy).toFixed(4),
                );
              },
            },
            0.56,
          )
          // 5-6. The ivory invitation card glides up out of the pocket
          .to(cardRef.current, { y: -RISE * H, duration: 1.4, ease: "power3.inOut" }, 1.45)
          .to(scene, { y: g.yCardOut, duration: 1.4, ease: "power3.inOut" }, 1.45)
          // 7. It moves smoothly to the foreground in front of the envelope
          .set(cardRef.current, { zIndex: 8 }, 2.7)
          .to(
            cardRef.current,
            {
              y: -FORWARD * H,
              scale: CARD_ZOOM,
              boxShadow: "0 2px 4px rgba(13,38,26,0.18), 0 16px 28px -10px rgba(13,38,26,0.32)",
              duration: 0.75,
            },
            2.75,
          )
          .to(scene, { y: g.yForward, duration: 0.75 }, 2.75)
          // 8. The card expands to fill the screen and dissolves seamlessly into the wedding invitation
          .to(
            cardRef.current,
            { y: g.coverY, scale: g.coverScale, duration: 0.95, ease: "power2.inOut" },
            3.42,
          )
          .to(hairRef.current, { opacity: 0, duration: 0.35 }, 3.42)
          .to(
            [backRef.current, pocketRef.current, flapRef.current],
            { y: H * 0.35, duration: 0.95, ease: "power1.in" },
            3.42,
          )
          .call(handOverToInvitation, [], 4.05)
          .to(rootRef.current, { opacity: 0, duration: 0.7, ease: "power1.inOut" }, 4.05);
      });
    } catch {
      handOverToInvitation();
      setClosedByUser(true);
    }
  };

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className={`fixed inset-0 z-[100] ${styles.overlay}`}
      role="dialog"
      aria-label="Wedding invitation envelope"
    >
      <EnvelopeDefs />

      {/* Full-size edge-to-edge couture envelope & wax seal */}
      <div ref={sceneRef} className={styles.scene}>
        <div ref={backRef} className={styles.back}>
          <EnvelopeBack />
        </div>

        <div ref={cardRef} className={styles.card}>
          <CardGrain className={styles.cardGrain} />
          <div ref={hairRef} className={styles.cardHair}>
            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              className="w-20 h-20 sm:w-24 sm:h-24 opacity-60"
              fill="none"
            >
              <circle cx="60" cy="60" r="38" stroke="#C5A059" strokeWidth="0.9" strokeOpacity="0.65" />
              <circle
                cx="60"
                cy="60"
                r="32"
                stroke="#C5A059"
                strokeWidth="0.7"
                strokeDasharray="2 3.5"
                strokeOpacity="0.55"
              />
              <path
                d="M60 36 L74 60 L60 84 L46 60 Z"
                stroke="#A5803B"
                strokeWidth="0.9"
                strokeOpacity="0.6"
              />
              <circle cx="60" cy="60" r="3" fill="#C5A059" fillOpacity="0.7" />
            </svg>
          </div>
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
        <PressIndicator wrapRef={indicatorRef} bobRef={bobRef} onOpen={handleOpen} />
      </div>
    </div>
  );
}
