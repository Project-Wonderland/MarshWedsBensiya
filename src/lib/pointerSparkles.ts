// Pure, deterministic physics and particle simulation for the interactive cursor
// shooting-star trail and radial 360° click glitter blast.

export type SparkleShape = "star4" | "spark" | "dot";

export interface SparkleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
  coreColor: string;
  shape: SparkleShape;
  rotation: number;
  vr: number;
  twinkleFreq: number;
  twinklePhase: number;
  drag: number;
  gravity: number;
}

export interface TrailPoint {
  x: number;
  y: number;
  age: number;
  maxAge: number;
}

export interface BlastRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  age: number;
  maxAge: number;
}

export interface PointerSparkleState {
  trail: TrailPoint[];
  particles: SparkleParticle[];
  rings: BlastRing[];
  cursorX: number;
  cursorY: number;
  cursorActiveAge: number;
  cursorFadeDuration: number;
  lastEmitX: number;
  lastEmitY: number;
  hasCursor: boolean;
}

export const SPARKLE_PALETTE = [
  { color: "#D4A33A", core: "#FFFDF7" }, // rich metallic gold (pops on ivory & emerald)
  { color: "#C5922E", core: "#FFF8E1" }, // burnished antique gold
  { color: "#E8C56B", core: "#FFFFFF" }, // champagne starlight gold
  { color: "#B27F22", core: "#FFF4D2" }, // warm amber gold
  { color: "#F5E2A8", core: "#FFFFFF" }, // pearl gold shimmer
] as const;

export const MAX_SPARKLE_PARTICLES = 260;
export const MAX_TRAIL_POINTS = 34;
export const TRAIL_MAX_AGE = 0.36;
export const CLICK_BLAST_COUNT = 30;
export const MAX_TRAIL_JUMP_PX = 220;

export function createPointerSparkleState(): PointerSparkleState {
  return {
    trail: [],
    particles: [],
    rings: [],
    cursorX: 0,
    cursorY: 0,
    cursorActiveAge: 99,
    cursorFadeDuration: 0.34,
    lastEmitX: 0,
    lastEmitY: 0,
    hasCursor: false,
  };
}

/**
 * Emits a crisp 360° circular glitter blast centered directly at the pointer coordinates.
 */
export function emitClickRoundBlast(
  state: PointerSparkleState,
  x: number,
  y: number,
  rng: () => number = Math.random,
): void {
  state.rings.push({
    x,
    y,
    radius: 6,
    maxRadius: 68,
    age: 0,
    maxAge: 0.42,
  });

  // Outer round ring of 18 primary 4-point celestial glitters evenly spaced around 360°
  const outerCount = 18;
  const phaseOffset = rng() * Math.PI * 2;
  for (let i = 0; i < outerCount; i++) {
    const baseAngle = phaseOffset + (i / outerCount) * Math.PI * 2;
    const angle = baseAngle + (rng() - 0.5) * 0.16;
    const speed = 200 + rng() * 85;
    const swatch = SPARKLE_PALETTE[Math.floor(rng() * SPARKLE_PALETTE.length)];

    state.particles.push({
      x: x + Math.cos(angle) * 6,
      y: y + Math.sin(angle) * 6,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 4.4 + rng() * 3.2,
      life: 0,
      maxLife: 0.62 + rng() * 0.30,
      color: swatch.color,
      coreColor: swatch.core,
      shape: i % 4 === 0 ? "spark" : "star4",
      rotation: rng() * Math.PI,
      vr: (rng() - 0.5) * 4.5,
      twinkleFreq: 18 + rng() * 14,
      twinklePhase: rng() * Math.PI * 2,
      drag: 3.1,
      gravity: 42,
    });
  }

  // Inner round ring of 12 delicate micro-glitter dust sparkles
  const innerCount = CLICK_BLAST_COUNT - outerCount;
  for (let i = 0; i < innerCount; i++) {
    const angle = phaseOffset + ((i + 0.5) / innerCount) * Math.PI * 2 + (rng() - 0.5) * 0.22;
    const speed = 95 + rng() * 75;
    const swatch = SPARKLE_PALETTE[Math.floor(rng() * SPARKLE_PALETTE.length)];

    state.particles.push({
      x: x + Math.cos(angle) * 3,
      y: y + Math.sin(angle) * 3,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 2.4 + rng() * 2.1,
      life: 0,
      maxLife: 0.50 + rng() * 0.28,
      color: swatch.color,
      coreColor: swatch.core,
      shape: i % 2 === 0 ? "dot" : "star4",
      rotation: rng() * Math.PI,
      vr: (rng() - 0.5) * 3.5,
      twinkleFreq: 22 + rng() * 16,
      twinklePhase: rng() * Math.PI * 2,
      drag: 3.6,
      gravity: 30,
    });
  }

  trimParticles(state);
}

/**
 * Records pointer movement to build the tapered shooting-star tail and shed gentle stardust.
 */
export function recordPointerMove(
  state: PointerSparkleState,
  x: number,
  y: number,
  rng: () => number = Math.random,
): void {
  const prevX = state.hasCursor ? state.cursorX : x;
  const prevY = state.hasCursor ? state.cursorY : y;
  const dx = x - prevX;
  const dy = y - prevY;
  const dist = Math.hypot(dx, dy);

  state.cursorX = x;
  state.cursorY = y;
  state.cursorActiveAge = 0;

  // Start a clean tail on initial entry or sudden pointer teleport across the screen
  if (!state.hasCursor || dist > MAX_TRAIL_JUMP_PX) {
    state.hasCursor = true;
    state.lastEmitX = x;
    state.lastEmitY = y;
    state.trail.length = 0;
    state.trail.push({ x, y, age: 0, maxAge: TRAIL_MAX_AGE });
    return;
  }

  // Smoothly interpolate fast cursor sweeps so the shooting-star tail stays silky
  const steps = Math.min(6, Math.max(1, Math.floor(dist / 12)));
  for (let s = 1; s <= steps; s++) {
    const t = s / steps;
    state.trail.push({
      x: prevX + dx * t,
      y: prevY + dy * t,
      age: (1 - t) * 0.014,
      maxAge: TRAIL_MAX_AGE,
    });
  }

  if (state.trail.length > MAX_TRAIL_POINTS) {
    state.trail.splice(0, state.trail.length - MAX_TRAIL_POINTS);
  }

  // Shed delicate twinkling stardust glitters along the comet tail
  const emitDist = Math.hypot(x - state.lastEmitX, y - state.lastEmitY);
  if (emitDist >= 8) {
    const count = emitDist > 30 ? 2 : 1;
    const inv = dist > 0.001 ? 1 / dist : 0;
    const dirX = dx * inv;
    const dirY = dy * inv;
    const perpX = -dirY;
    const perpY = dirX;

    for (let i = 0; i < count; i++) {
      const swatch = SPARKLE_PALETTE[Math.floor(rng() * SPARKLE_PALETTE.length)];
      const spread = (rng() - 0.5) * 34;
      const backDrift = -(14 + rng() * 28);
      state.particles.push({
        x: x - dirX * (3 + rng() * 9) + perpX * ((rng() - 0.5) * 5),
        y: y - dirY * (3 + rng() * 9) + perpY * ((rng() - 0.5) * 5),
        vx: dirX * backDrift + perpX * spread,
        vy: dirY * backDrift + perpY * spread + 8,
        size: 2.0 + rng() * 2.4,
        life: 0,
        maxLife: 0.42 + rng() * 0.30,
        color: swatch.color,
        coreColor: swatch.core,
        shape: rng() > 0.38 ? "star4" : "dot",
        rotation: rng() * Math.PI,
        vr: (rng() - 0.5) * 3.4,
        twinkleFreq: 16 + rng() * 14,
        twinklePhase: rng() * Math.PI * 2,
        drag: 3.1,
        gravity: 24,
      });
    }

    state.lastEmitX = x;
    state.lastEmitY = y;
    trimParticles(state);
  }
}

/**
 * Advances all shooting-star trail points, click rings, and glitter particles by dt seconds.
 * Returns true if any visual element is still active (so the rAF loop can sleep when idle).
 */
export function stepPointerSparkles(state: PointerSparkleState, dt: number): boolean {
  const safeDt = Math.min(Math.max(dt, 0), 0.05);

  if (state.hasCursor) {
    state.cursorActiveAge += safeDt;
  }

  for (let i = state.trail.length - 1; i >= 0; i--) {
    const pt = state.trail[i];
    pt.age += safeDt;
    if (pt.age >= pt.maxAge) {
      state.trail.splice(i, 1);
    }
  }

  for (let i = state.rings.length - 1; i >= 0; i--) {
    const r = state.rings[i];
    r.age += safeDt;
    if (r.age >= r.maxAge) {
      state.rings.splice(i, 1);
    } else {
      const progress = r.age / r.maxAge;
      const eased = 1 - Math.pow(1 - progress, 3);
      r.radius = 4 + (r.maxRadius - 4) * eased;
    }
  }

  for (let i = state.particles.length - 1; i >= 0; i--) {
    const p = state.particles[i];
    p.life += safeDt;
    if (p.life >= p.maxLife) {
      state.particles.splice(i, 1);
      continue;
    }
    const damping = Math.exp(-p.drag * safeDt);
    p.vx *= damping;
    p.vy = p.vy * damping + p.gravity * safeDt;
    p.x += p.vx * safeDt;
    p.y += p.vy * safeDt;
    p.rotation += p.vr * safeDt;
  }

  const headVisible = state.hasCursor && state.cursorActiveAge < state.cursorFadeDuration;
  return headVisible || state.trail.length > 0 || state.rings.length > 0 || state.particles.length > 0;
}

function trimParticles(state: PointerSparkleState) {
  if (state.particles.length > MAX_SPARKLE_PARTICLES) {
    state.particles.splice(0, state.particles.length - MAX_SPARKLE_PARTICLES);
  }
}
