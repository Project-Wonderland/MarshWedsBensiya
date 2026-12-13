"use client";

import { useEffect, useRef } from "react";
import {
  createPointerSparkleState,
  emitClickRoundBlast,
  recordPointerMove,
  stepPointerSparkles,
  type SparkleParticle,
} from "@/lib/pointerSparkles";

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  radius: number,
  innerRatio: number,
) {
  const inner = radius * innerRatio;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? radius : inner;
    const angle = (i * Math.PI) / 4;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function drawSparkleParticle(ctx: CanvasRenderingContext2D, p: SparkleParticle) {
  const t = p.life / p.maxLife;
  const fade = Math.pow(1 - t, 1.35);
  const twinkle = 0.62 + 0.38 * Math.sin(p.life * p.twinkleFreq + p.twinklePhase);
  const alpha = fade * twinkle;
  if (alpha <= 0.02) return;

  const scale = (0.35 + 0.65 * Math.sin(Math.min(1, t * 4.5) * (Math.PI / 2))) * (1 - t * 0.32);
  const r = p.size * scale;

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);

  // Soft golden sparkle aura so glitters shimmer clearly on both ivory and emerald surfaces
  ctx.shadowColor = p.color;
  ctx.shadowBlur = r * 2.4;

  if (p.shape === "star4") {
    ctx.globalAlpha = alpha;
    drawFourPointStar(ctx, r * 1.45, 0.24);
    ctx.fillStyle = p.color;
    ctx.fill();

    // Bright starlight inner core
    ctx.shadowBlur = 0;
    ctx.globalAlpha = alpha * 0.92;
    drawFourPointStar(ctx, r * 0.72, 0.28);
    ctx.fillStyle = p.coreColor;
    ctx.fill();
  } else if (p.shape === "spark") {
    ctx.globalAlpha = alpha;
    drawFourPointStar(ctx, r * 1.2, 0.16);
    ctx.fillStyle = p.coreColor;
    ctx.fill();
  } else {
    ctx.globalAlpha = alpha * 0.92;
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(0.8, r * 0.58), 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(0.45, r * 0.28), 0, Math.PI * 2);
    ctx.fillStyle = p.coreColor;
    ctx.fill();
  }

  ctx.restore();
}

export default function CursorSparkleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const state = createPointerSparkleState();
    let rafId: number | null = null;
    let lastTs = 0;
    let width = canvas.clientWidth || window.innerWidth;
    let height = canvas.clientHeight || window.innerHeight;

    const resize = (force = false) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextWidth = canvas.clientWidth || window.innerWidth;
      const nextHeight = canvas.clientHeight || window.innerHeight;
      // Skip the bitmap reset (it clears the canvas) when only the phone's address bar moved.
      if (!force && nextWidth === width && nextHeight === height) return;
      width = nextWidth;
      height = nextHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const onResize = () => resize();

    resize(true);

    const drawShootingStar = () => {
      const pts = state.trail;
      if (pts.length >= 2) {
        // Soft luminous burnished-gold outer comet tail + crisp starlight inner core
        for (let i = 1; i < pts.length; i++) {
          const prev = pts[i - 1];
          const curr = pts[i];
          const lifeRatio = Math.max(0, 1 - curr.age / curr.maxAge);
          const posRatio = i / (pts.length - 1);
          const strength = lifeRatio * posRatio;
          if (strength <= 0.02) continue;

          // Outer warm burnished-gold comet glow (reads clearly on ivory & dark emerald)
          ctx.save();
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.strokeStyle = `rgba(198, 150, 48, ${(strength * 0.56).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.8, strength * 8.0);
          ctx.shadowColor = "rgba(218, 174, 72, 0.85)";
          ctx.shadowBlur = 10;
          ctx.stroke();

          // Crisp starlight ivory-gold core tapering smoothly to a needle point
          ctx.shadowBlur = 0;
          ctx.strokeStyle = `rgba(255, 252, 240, ${(strength * 0.92).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.45, strength * 2.6);
          ctx.stroke();
          ctx.restore();
        }
      }

      // Luminous shooting-star 4-point head while moving (fades cleanly when idle)
      if (state.hasCursor && state.cursorActiveAge < state.cursorFadeDuration && pts.length > 0) {
        const headAlpha = Math.pow(
          Math.max(0, 1 - state.cursorActiveAge / state.cursorFadeDuration),
          1.15,
        );
        if (headAlpha > 0.02) {
          ctx.save();
          ctx.translate(state.cursorX, state.cursorY);
          ctx.globalAlpha = headAlpha;

          // Soft radiant golden-white halo
          const halo = ctx.createRadialGradient(0, 0, 0.5, 0, 0, 15);
          halo.addColorStop(0, "rgba(255, 253, 245, 0.96)");
          halo.addColorStop(0.38, "rgba(214, 166, 62, 0.58)");
          halo.addColorStop(1, "rgba(214, 166, 62, 0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(0, 0, 15, 0, Math.PI * 2);
          ctx.fill();

          // Crisp 4-point shooting star tip
          drawFourPointStar(ctx, 9.5, 0.22);
          ctx.fillStyle = "#FFFDF6";
          ctx.shadowColor = "#D4A33A";
          ctx.shadowBlur = 9;
          ctx.fill();
          ctx.restore();
        }
      }
    };

    const drawBlastRings = () => {
      for (let i = 0; i < state.rings.length; i++) {
        const ring = state.rings[i];
        const progress = ring.age / ring.maxAge;
        const alpha = Math.pow(1 - progress, 1.8) * 0.52;
        if (alpha <= 0.01) continue;

        ctx.save();
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(218, 184, 106, ${alpha.toFixed(3)})`;
        ctx.lineWidth = Math.max(0.7, (1 - progress) * 2.0);
        ctx.shadowColor = "rgba(229, 205, 139, 0.55)";
        ctx.shadowBlur = 6;
        ctx.stroke();
        ctx.restore();
      }
    };

    const tick = (ts: number) => {
      const dt = lastTs ? (ts - lastTs) / 1000 : 0.016;
      lastTs = ts;

      ctx.clearRect(0, 0, width, height);
      const active = stepPointerSparkles(state, dt);

      drawShootingStar();
      drawBlastRings();
      for (let i = 0; i < state.particles.length; i++) {
        drawSparkleParticle(ctx, state.particles[i]);
      }

      if (active) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
        lastTs = 0;
      }
    };

    const wakeLoop = () => {
      if (rafId === null) {
        lastTs = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      // Shooting-star tail follows mouse/pen cursor glide
      if (e.pointerType === "touch") return;
      recordPointerMove(state, e.clientX, e.clientY);
      wakeLoop();
    };

    const handlePointerDown = (e: PointerEvent) => {
      emitClickRoundBlast(state, e.clientX, e.clientY);
      wakeLoop();
    };

    const handlePointerLeave = () => {
      state.hasCursor = false;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("blur", handlePointerLeave);
    document.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("blur", handlePointerLeave);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="cursor-sparkle-canvas"
      className="fixed left-0 top-0 w-full h-[100lvh] pointer-events-none z-[120]"
    />
  );
}
