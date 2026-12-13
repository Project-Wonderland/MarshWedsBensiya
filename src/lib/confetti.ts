import {
  computePieceShading,
  createBurstPieces,
  createShowerPieces,
  MAX_ACTIVE_CONFETTI,
  stepConfettiPieces,
  type ConfettiPiece,
} from "./confettiPhysics";

let canvas: HTMLCanvasElement | null = null;
let ctx: CanvasRenderingContext2D | null = null;
let pieces: ConfettiPiece[] = [];
let rafId: number | null = null;
let lastTs = 0;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function ensureCanvas(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") return false;

  if (!canvas || !canvas.isConnected) {
    canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.setAttribute("data-testid", "confetti-canvas");
    canvas.style.position = "fixed";
    canvas.style.inset = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "115";
    document.body.appendChild(canvas);
    ctx = canvas.getContext("2d");
  }

  if (!ctx) return false;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  const targetW = Math.max(1, Math.floor(w * dpr));
  const targetH = Math.max(1, Math.floor(h * dpr));

  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return true;
}

function drawPiece(c: CanvasRenderingContext2D, p: ConfettiPiece) {
  const { scaleX, scaleY, fillColor, glintAlpha, opacity } = computePieceShading(p);
  if (opacity <= 0.01) return;

  c.save();
  c.translate(p.x, p.y);
  c.rotate(p.yaw);
  c.scale(scaleX, scaleY);
  c.globalAlpha = opacity;

  // Delicate ambient shadow gives real paper depth over both ivory & dark cards
  c.shadowColor = "rgba(19, 46, 34, 0.16)";
  c.shadowBlur = 3;
  c.shadowOffsetY = 2;

  const hw = p.width * 0.5;
  const hh = p.height * 0.5;

  c.beginPath();
  if (p.shape === "petal") {
    c.moveTo(0, -hh);
    c.bezierCurveTo(hw * 1.15, -hh * 0.5, hw * 1.05, hh * 0.65, 0, hh);
    c.bezierCurveTo(-hw * 1.05, hh * 0.65, -hw * 1.15, -hh * 0.5, 0, -hh);
  } else {
    const r = p.shape === "ribbon" ? 1 : 1.5;
    c.moveTo(-hw + r, -hh);
    c.lineTo(hw - r, -hh);
    c.quadraticCurveTo(hw, -hh, hw, -hh + r);
    c.lineTo(hw, hh - r);
    c.quadraticCurveTo(hw, hh, hw - r, hh);
    c.lineTo(-hw + r, hh);
    c.quadraticCurveTo(-hw, hh, -hw, hh - r);
    c.lineTo(-hw, -hh + r);
    c.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  }
  c.closePath();

  c.fillStyle = fillColor;
  c.fill();

  // Subtle metallic/satin glint as the confetti tilts toward the light
  if (glintAlpha > 0.03) {
    c.shadowColor = "transparent";
    c.globalAlpha = opacity * glintAlpha;
    c.fillStyle = p.sheenColor;
    c.fill();
  }

  c.restore();
}

function tick(ts: number) {
  if (!ctx || !canvas) {
    rafId = null;
    return;
  }

  const dt = lastTs ? (ts - lastTs) / 1000 : 0.016;
  lastTs = ts;

  const w = window.innerWidth;
  const h = window.innerHeight;
  ensureCanvas();
  ctx.clearRect(0, 0, w, h);

  pieces = stepConfettiPieces(pieces, dt, h);

  for (let i = 0; i < pieces.length; i++) {
    if (pieces[i].age >= 0) {
      drawPiece(ctx, pieces[i]);
    }
  }

  if (pieces.length > 0) {
    rafId = requestAnimationFrame(tick);
  } else {
    rafId = null;
    lastTs = 0;
  }
}

function enqueuePieces(next: ConfettiPiece[]) {
  if (prefersReducedMotion()) return;
  if (!ensureCanvas()) return;

  pieces.push(...next);
  if (pieces.length > MAX_ACTIVE_CONFETTI) {
    pieces.splice(0, pieces.length - MAX_ACTIVE_CONFETTI);
  }

  if (rafId === null) {
    lastTs = 0;
    rafId = requestAnimationFrame(tick);
  }
}

/**
 * Fires a graceful, modest burst of realistic 3D-tumbling gold foil and ivory paper confetti.
 */
export const triggerConfetti = () => {
  if (typeof window === "undefined") return;
  enqueuePieces(createBurstPieces(window.innerWidth, window.innerHeight));
};

/**
 * Releases a light, realistic overhead shower of gently fluttering wedding confetti slips.
 */
export const triggerGoldenShower = () => {
  if (typeof window === "undefined") return;
  enqueuePieces(createShowerPieces(window.innerWidth, window.innerHeight));
};

/** Test-only cleanup helper to cancel any active animation loop and remove the overlay canvas. */
export const resetConfetti = () => {
  if (rafId !== null && typeof cancelAnimationFrame === "function") {
    cancelAnimationFrame(rafId);
  }
  rafId = null;
  lastTs = 0;
  pieces = [];
  if (canvas?.parentElement) {
    canvas.parentElement.removeChild(canvas);
  }
  canvas = null;
  ctx = null;
};
