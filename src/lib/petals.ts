export type PetalKind = "rose" | "jasmine" | "goldLeaf";

export interface PetalParticle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  swayPhase: number;
  swaySpeed: number;
  swayAmplitude: number;
  opacity: number;
  kind: PetalKind;
  depth: number; // 0.55 to 1.15 for subtle parallax depth
}

export interface PointerState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  active: boolean;
}

export interface ViewportBounds {
  width: number;
  height: number;
}

/** Deterministic PRNG (Mulberry32) so initial petal layouts are balanced and testable. */
export function createSeededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Choose a gentle, lightweight particle budget based on device type and motion preference. */
export function getPetalBudget(options: {
  width: number;
  isTouch: boolean;
  reducedMotion: boolean;
  density?: "stage" | "ambient";
}): number {
  if (options.reducedMotion) return 0;
  const isStage = options.density === "stage";
  if (options.isTouch || options.width < 640) {
    return isStage ? 10 : 8;
  }
  if (options.width < 1024) {
    return isStage ? 16 : 12;
  }
  return isStage ? 22 : 16;
}

const KINDS: PetalKind[] = ["rose", "jasmine", "rose", "goldLeaf", "jasmine"];

export function createInitialPetals(
  count: number,
  bounds: ViewportBounds,
  seed = 20270116,
): PetalParticle[] {
  const rand = createSeededRandom(seed);
  const petals: PetalParticle[] = [];

  for (let i = 0; i < count; i++) {
    const depth = 0.6 + rand() * 0.55;
    petals.push({
      id: i,
      x: rand() * Math.max(bounds.width, 1),
      y: rand() * Math.max(bounds.height, 1),
      vx: (rand() - 0.5) * 0.25,
      vy: (0.28 + rand() * 0.36) * depth,
      size: (8 + rand() * 8) * depth,
      rotation: rand() * Math.PI * 2,
      rotationSpeed: (rand() - 0.5) * 0.018,
      swayPhase: rand() * Math.PI * 2,
      swaySpeed: 0.01 + rand() * 0.012,
      swayAmplitude: 0.22 + rand() * 0.32,
      opacity: 0.35 + rand() * 0.4,
      kind: KINDS[i % KINDS.length],
      depth,
    });
  }

  return petals;
}

/**
 * Advances a single petal by `dt` (normalized around 1.0 = 16.67ms frame).
 * When the pointer passes nearby, a soft breeze deflects and flutters the petal naturally.
 */
export function stepPetal(
  petal: PetalParticle,
  bounds: ViewportBounds,
  pointer: PointerState,
  dt = 1,
): PetalParticle {
  const clampedDt = Math.min(Math.max(dt, 0.1), 2.5);
  const nextPhase = petal.swayPhase + petal.swaySpeed * clampedDt;

  let vx = petal.vx * 0.965;
  let vy = petal.vy;
  let rotSpeed = petal.rotationSpeed;

  // Natural gentle breeze drift
  const swayX = Math.sin(nextPhase) * petal.swayAmplitude * petal.depth;

  // Cursor interaction: subtle magnetic breeze & flutter within radius
  if (pointer.active) {
    const dx = petal.x - pointer.x;
    const dy = petal.y - pointer.y;
    const distSq = dx * dx + dy * dy;
    const radius = 155;

    if (distSq > 0.01 && distSq < radius * radius) {
      const dist = Math.sqrt(distSq);
      const falloff = 1 - dist / radius;
      const strength = falloff * falloff * 0.42 * petal.depth;

      // Combine gentle outward draft with pointer wake velocity
      vx += ((dx / dist) * strength + pointer.vx * 0.045 * falloff) * clampedDt;
      vy += ((dy / dist) * strength * 0.45 + Math.abs(pointer.vy) * 0.02 * falloff) * clampedDt;
      rotSpeed += (dx >= 0 ? 1 : -1) * 0.004 * falloff;
    }
  }

  // Clamp velocity so petals always drift gracefully, never shoot off-screen
  vx = Math.max(-2.6, Math.min(2.6, vx));
  const baseVy = 0.34 * petal.depth;
  vy = vy * 0.97 + baseVy * 0.03;
  vy = Math.max(0.12, Math.min(2.4, vy));

  // Dampen spin back toward gentle tumble
  rotSpeed = Math.max(-0.06, Math.min(0.06, rotSpeed * 0.985));

  let x = petal.x + (vx + swayX) * clampedDt;
  let y = petal.y + vy * clampedDt;

  const margin = petal.size * 2.2;
  if (y > bounds.height + margin) {
    y = -margin;
    x = ((x % Math.max(bounds.width, 1)) + bounds.width) % Math.max(bounds.width, 1);
    vx *= 0.25;
  } else if (y < -margin * 2) {
    y = -margin;
  }

  if (x < -margin) {
    x = bounds.width + margin;
  } else if (x > bounds.width + margin) {
    x = -margin;
  }

  return {
    ...petal,
    x,
    y,
    vx,
    vy,
    swayPhase: nextPhase,
    rotation: petal.rotation + rotSpeed * clampedDt,
    rotationSpeed: rotSpeed,
  };
}
