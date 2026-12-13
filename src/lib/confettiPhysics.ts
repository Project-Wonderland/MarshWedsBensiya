// Pure, decoupled 3D-tumbling metallic foil & satin paper confetti physics.
// Designed for restrained, natural, realistic wedding celebrations (never messy or spammy).

export type ConfettiShape = "ribbon" | "rect" | "petal";

export interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  color: string;
  backColor: string;
  sheenColor: string;
  metallic: boolean;
  shape: ConfettiShape;
  pitch: number;
  roll: number;
  yaw: number;
  vPitch: number;
  vRoll: number;
  vYaw: number;
  flutterFreq: number;
  flutterAmp: number;
  flutterPhase: number;
  drag: number;
  terminalVy: number;
  age: number; // negative age acts as natural staggered release delay
  maxAge: number;
}

export interface ConfettiSwatch {
  color: string;
  backColor: string;
  sheenColor: string;
  metallic: boolean;
}

export const WEDDING_CONFETTI_SWATCHES: readonly ConfettiSwatch[] = [
  // Brushed champagne gold foil
  { color: "#D6B463", backColor: "#A68238", sheenColor: "#FFF6DB", metallic: true },
  // Light sunlit gold foil
  { color: "#E5CD8B", backColor: "#BA9748", sheenColor: "#FFFBF0", metallic: true },
  // Antique wedding gold
  { color: "#C5A059", backColor: "#8E6C2A", sheenColor: "#F9EBC3", metallic: true },
  // Satin cream-ivory tissue paper
  { color: "#F7F1E3", backColor: "#E4D7BE", sheenColor: "#FFFFFF", metallic: false },
  // Deep botanical forest emerald velvet accent
  { color: "#132E22", backColor: "#244A39", sheenColor: "#48745E", metallic: false },
];

export const DEFAULT_BURST_COUNT = 26;
export const DEFAULT_SHOWER_COUNT = 34;
export const MAX_ACTIVE_CONFETTI = 110;

const SHAPES: readonly ConfettiShape[] = ["rect", "ribbon", "rect", "petal"];

function pickSwatch(rng: () => number): ConfettiSwatch {
  // Favor luminous gold foil & ivory silk with a restrained touch of emerald
  const r = rng();
  if (r < 0.30) return WEDDING_CONFETTI_SWATCHES[0];
  if (r < 0.56) return WEDDING_CONFETTI_SWATCHES[1];
  if (r < 0.74) return WEDDING_CONFETTI_SWATCHES[2];
  if (r < 0.90) return WEDDING_CONFETTI_SWATCHES[3];
  return WEDDING_CONFETTI_SWATCHES[4];
}

function dimensionsForShape(shape: ConfettiShape, rng: () => number): { width: number; height: number } {
  if (shape === "ribbon") {
    return { width: 5.0 + rng() * 2.6, height: 13 + rng() * 5.5 };
  }
  if (shape === "petal") {
    return { width: 7.5 + rng() * 3.0, height: 9.5 + rng() * 3.5 };
  }
  return { width: 6.8 + rng() * 3.5, height: 9.0 + rng() * 4.0 };
}

/**
 * Creates a restrained, graceful lofting burst of realistic 3D-tumbling paper/foil slips.
 */
export function createBurstPieces(
  vw: number,
  vh: number,
  count: number = DEFAULT_BURST_COUNT,
  rng: () => number = Math.random,
): ConfettiPiece[] {
  const pieces: ConfettiPiece[] = [];
  const originX = vw * 0.5;
  const originY = vh * 0.62;

  for (let i = 0; i < count; i++) {
    const swatch = pickSwatch(rng);
    const shape = SHAPES[Math.floor(rng() * SHAPES.length)];
    const { width, height } = dimensionsForShape(shape, rng);

    // Natural graceful wide upward fan so pieces separate airily instead of clumping
    const angle = -Math.PI * 0.5 + (rng() - 0.5) * 1.55;
    const speed = 380 + rng() * 300;

    pieces.push({
      x: originX + (rng() - 0.5) * Math.min(260, vw * 0.36),
      y: originY + (rng() - 0.5) * 32,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      width,
      height,
      color: swatch.color,
      backColor: swatch.backColor,
      sheenColor: swatch.sheenColor,
      metallic: swatch.metallic,
      shape,
      pitch: rng() * Math.PI * 2,
      roll: rng() * Math.PI * 2,
      yaw: rng() * Math.PI * 2,
      vPitch: (rng() > 0.5 ? 1 : -1) * (3.2 + rng() * 4.4),
      vRoll: (rng() > 0.5 ? 1 : -1) * (2.0 + rng() * 3.6),
      vYaw: (rng() - 0.5) * 2.4,
      flutterFreq: 2.2 + rng() * 2.4,
      flutterAmp: 24 + rng() * 34,
      flutterPhase: rng() * Math.PI * 2,
      drag: 2.35 + rng() * 0.75,
      terminalVy: 68 + rng() * 48,
      age: -(rng() * 0.12),
      maxAge: 3.6 + rng() * 1.3,
    });
  }

  return pieces;
}

/**
 * Creates a gentle, airy overhead shower of 3D-tumbling gold foil and ivory paper confetti.
 * Uses staggered release delays so pieces drift naturally instead of dumping all at once.
 */
export function createShowerPieces(
  vw: number,
  vh: number,
  count: number = DEFAULT_SHOWER_COUNT,
  rng: () => number = Math.random,
): ConfettiPiece[] {
  const pieces: ConfettiPiece[] = [];
  const margin = Math.min(56, vw * 0.08);
  const usableW = Math.max(100, vw - margin * 2);

  for (let i = 0; i < count; i++) {
    const swatch = pickSwatch(rng);
    const shape = SHAPES[Math.floor(rng() * SHAPES.length)];
    const { width, height } = dimensionsForShape(shape, rng);

    // Evenly stratify across the top canopy with gentle organic jitter
    const slot = (i + rng() * 0.85) / count;
    const x = margin + slot * usableW;
    const y = -12 - rng() * Math.min(48, vh * 0.06);

    pieces.push({
      x,
      y,
      vx: (rng() - 0.5) * 48,
      vy: 85 + rng() * 75,
      width,
      height,
      color: swatch.color,
      backColor: swatch.backColor,
      sheenColor: swatch.sheenColor,
      metallic: swatch.metallic,
      shape,
      pitch: rng() * Math.PI * 2,
      roll: rng() * Math.PI * 2,
      yaw: rng() * Math.PI * 2,
      vPitch: (rng() > 0.5 ? 1 : -1) * (2.6 + rng() * 3.8),
      vRoll: (rng() > 0.5 ? 1 : -1) * (1.8 + rng() * 3.2),
      vYaw: (rng() - 0.5) * 2.0,
      flutterFreq: 2.0 + rng() * 2.2,
      flutterAmp: 28 + rng() * 36,
      flutterPhase: rng() * Math.PI * 2,
      drag: 2.1 + rng() * 0.65,
      terminalVy: 76 + rng() * 54,
      age: -(rng() * 0.68), // gentle staggered release across ~0.68s
      maxAge: 4.4 + rng() * 1.4,
    });
  }

  return pieces;
}

export interface PieceShading {
  scaleX: number;
  scaleY: number;
  fillColor: string;
  glintAlpha: number;
  opacity: number;
}

/**
 * Computes 3D foreshortening, front/back face selection, metallic specular flash,
 * and smooth fade-in/fade-out alpha for a single confetti piece.
 */
export function computePieceShading(piece: ConfettiPiece): PieceShading {
  const cosPitch = Math.cos(piece.pitch);
  const cosRoll = Math.cos(piece.roll);

  // Keep a tiny minimum thickness so paper never vanishes into a zero-pixel flicker
  const scaleY = Math.max(0.14, Math.abs(cosPitch));
  const scaleX = Math.max(0.28, Math.abs(cosRoll));

  const frontFacing = cosPitch * cosRoll >= 0;
  const fillColor = frontFacing ? piece.color : piece.backColor;

  // Metallic gold foil flashes crisply when angled toward the overhead light
  const lightDot = Math.abs(Math.sin(piece.pitch + 0.55) * Math.cos(piece.roll - 0.35));
  const glintAlpha = piece.metallic ? Math.pow(lightDot, 4) * 0.68 : Math.pow(lightDot, 5) * 0.18;

  const fadeIn = Math.min(1, Math.max(0, piece.age / 0.14));
  const remaining = piece.maxAge - piece.age;
  const fadeOut = Math.min(1, Math.max(0, remaining / 0.85));

  return {
    scaleX,
    scaleY,
    fillColor,
    glintAlpha,
    opacity: fadeIn * fadeOut,
  };
}

/**
 * Integrates aerodynamic paper physics (air drag, gentle terminal fall speed,
 * horizontal leaf-flutter sway, and 3D tumbling) for all active confetti pieces.
 */
export function stepConfettiPieces(
  pieces: ConfettiPiece[],
  dt: number,
  vh: number,
): ConfettiPiece[] {
  const safeDt = Math.min(Math.max(dt, 0), 0.05);
  const alive: ConfettiPiece[] = [];
  const gravity = 460;

  for (let i = 0; i < pieces.length; i++) {
    const p = pieces[i];
    p.age += safeDt;

    if (p.age < 0) {
      // Waiting for staggered release
      alive.push(p);
      continue;
    }

    if (p.age >= p.maxAge || p.y > vh + 40) {
      continue;
    }

    // Air resistance rapidly bleeds off launch impulse into natural light-paper drift
    const damping = Math.exp(-p.drag * safeDt);
    p.vx *= damping;

    // Gravity accelerates toward gentle paper terminal velocity
    if (p.vy < p.terminalVy) {
      p.vy = Math.min(p.terminalVy, p.vy + gravity * safeDt);
    } else {
      // Smoothly ease downward velocity down toward terminal fall speed
      p.vy = p.terminalVy + (p.vy - p.terminalVy) * damping;
    }

    // Real paper oscillates sideways as it pitches & tumbles through air
    const flutterVx = Math.cos(p.age * p.flutterFreq + p.flutterPhase) * p.flutterAmp;
    const flutterLift = Math.sin(p.age * p.flutterFreq * 1.3 + p.flutterPhase) * 14;

    p.x += (p.vx + flutterVx) * safeDt;
    p.y += (p.vy + flutterLift) * safeDt;

    // 3D tumbling slows subtly as air drag settles the piece
    p.pitch += p.vPitch * safeDt;
    p.roll += p.vRoll * safeDt;
    p.yaw += p.vYaw * safeDt + flutterVx * 0.004 * safeDt;

    alive.push(p);
  }

  return alive;
}
