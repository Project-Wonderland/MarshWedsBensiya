"use client";

import { useEffect, useRef, useState } from "react";
import { INVITATION_OPEN_EVENT } from "@/lib/envelope";
import {
  createInitialPetals,
  getPetalBudget,
  stepPetal,
  type PetalParticle,
  type PointerState,
} from "@/lib/petals";

interface BotanicalCanvasProps {
  className?: string;
  density?: "stage" | "ambient";
  seed?: number;
  paused?: boolean;
  waitForOpen?: boolean;
}

function drawPetal(ctx: CanvasRenderingContext2D, p: PetalParticle) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);
  ctx.globalAlpha = p.opacity;

  const s = p.size;

  if (p.kind === "rose") {
    // Delicate translucent ivory-champagne rose petal
    const grad = ctx.createRadialGradient(-s * 0.15, -s * 0.2, s * 0.1, 0, 0, s);
    grad.addColorStop(0, "#FFFDF9");
    grad.addColorStop(0.55, "#F6ECDC");
    grad.addColorStop(1, "#E5D0B1");
    ctx.fillStyle = grad;

    ctx.beginPath();
    ctx.moveTo(0, -s * 0.85);
    ctx.bezierCurveTo(s * 0.85, -s * 0.55, s * 0.78, s * 0.55, 0, s * 0.88);
    ctx.bezierCurveTo(-s * 0.78, s * 0.55, -s * 0.85, -s * 0.55, 0, -s * 0.85);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(197, 160, 89, 0.28)";
    ctx.lineWidth = 0.6;
    ctx.stroke();
  } else if (p.kind === "jasmine") {
    // Soft pearl-white elongated jasmine blossom petal
    const grad = ctx.createLinearGradient(0, -s, 0, s);
    grad.addColorStop(0, "#FFFFFF");
    grad.addColorStop(0.7, "#FAF4E8");
    grad.addColorStop(1, "#E8D9BE");
    ctx.fillStyle = grad;

    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 0.48, -s * 0.35, s * 0.42, s * 0.5, 0, s * 0.9);
    ctx.bezierCurveTo(-s * 0.42, s * 0.5, -s * 0.48, -s * 0.35, 0, -s);
    ctx.closePath();
    ctx.fill();
  } else {
    // Whisper-thin champagne gold botanical leaf flake
    const grad = ctx.createLinearGradient(-s * 0.5, -s * 0.7, s * 0.5, s * 0.7);
    grad.addColorStop(0, "#F5E4B8");
    grad.addColorStop(0.5, "#D4B16A");
    grad.addColorStop(1, "#A8843E");
    ctx.fillStyle = grad;

    ctx.beginPath();
    ctx.moveTo(0, -s * 0.75);
    ctx.quadraticCurveTo(s * 0.55, 0, 0, s * 0.75);
    ctx.quadraticCurveTo(-s * 0.55, 0, 0, -s * 0.75);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Lightweight, pointer-responsive floating floral petals layer.
 * Responds softly to cursor movement on desktop, scales down gently on touch devices,
 * and disables motion automatically when prefers-reduced-motion is set.
 */
export default function BotanicalCanvas({
  className = "",
  density = "ambient",
  seed = 20270116,
  paused = false,
  waitForOpen = false,
}: BotanicalCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [unlocked, setUnlocked] = useState(!waitForOpen);

  useEffect(() => {
    if (!waitForOpen) return;
    const isAutostart =
      typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).get("autostart") === "1";
    let timer: ReturnType<typeof setTimeout> | null = null;
    if (isAutostart) {
      timer = setTimeout(() => setUnlocked(true), 0);
      return () => {
        if (timer) clearTimeout(timer);
      };
    }

    const onOpen = () => {
      // Wait until the envelope reveal finishes before waking ambient petals.
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => setUnlocked(true), 3800);
    };
    window.addEventListener(INVITATION_OPEN_EVENT, onOpen, { once: true });
    return () => {
      window.removeEventListener(INVITATION_OPEN_EVENT, onOpen);
      if (timer) clearTimeout(timer);
    };
  }, [waitForOpen]);

  const effectivePaused = paused || !unlocked;

  useEffect(() => {
    if (effectivePaused) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouch =
      window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;

    let width = canvas.clientWidth || window.innerWidth;
    let height = canvas.clientHeight || window.innerHeight;
    const budget = getPetalBudget({ width, isTouch, reducedMotion, density });

    if (budget === 0) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = 1;
    const resize = (force = false) => {
      const nextWidth = canvas.clientWidth || window.innerWidth;
      const nextHeight = canvas.clientHeight || window.innerHeight;
      // Phones fire "resize" whenever the address bar shows/hides while scrolling. Resetting the
      // bitmap clears it (a visible flash), so only do it when the canvas box really changed.
      if (!force && nextWidth === width && nextHeight === height) return;
      width = nextWidth;
      height = nextHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const onResize = () => resize();
    resize(true);

    let petals = createInitialPetals(budget, { width, height }, seed);
    const pointer: PointerState = { x: -999, y: -999, vx: 0, vy: 0, active: false };
    let pointerTimeout: ReturnType<typeof setTimeout> | null = null;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      if (pointer.active) {
        pointer.vx = Math.max(-18, Math.min(18, nx - pointer.x));
        pointer.vy = Math.max(-18, Math.min(18, ny - pointer.y));
      } else {
        pointer.vx = 0;
        pointer.vy = 0;
      }
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;

      if (pointerTimeout) clearTimeout(pointerTimeout);
      pointerTimeout = setTimeout(() => {
        pointer.active = false;
        pointer.vx = 0;
        pointer.vy = 0;
      }, 280);
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.vx = 0;
      pointer.vy = 0;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();
    const FRAME_INTERVAL_MS = 32; // Smooth ~30fps budget for slow drifting petals

    const frame = (now: number) => {
      if (!document.hidden) {
        const elapsed = now - lastTime;
        if (elapsed >= FRAME_INTERVAL_MS) {
          const dt = elapsed / 16.667;
          lastTime = now;

          ctx.clearRect(0, 0, width, height);
          const bounds = { width, height };

          petals = petals.map((p) => {
            const updated = stepPetal(p, bounds, pointer, dt);
            drawPetal(ctx, updated);
            return updated;
          });

          pointer.vx *= 0.86;
          pointer.vy *= 0.86;
        }
      } else {
        lastTime = now;
      }

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (pointerTimeout) clearTimeout(pointerTimeout);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
    };
  }, [density, seed, effectivePaused]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="botanical-canvas"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
