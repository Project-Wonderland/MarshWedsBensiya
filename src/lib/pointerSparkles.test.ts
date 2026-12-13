import { describe, expect, it } from "vitest";
import {
  CLICK_BLAST_COUNT,
  createPointerSparkleState,
  emitClickRoundBlast,
  MAX_SPARKLE_PARTICLES,
  MAX_TRAIL_POINTS,
  recordPointerMove,
  stepPointerSparkles,
} from "./pointerSparkles";

function seededRng(seed = 42) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

describe("pointerSparkles", () => {
  it("emits a 360-degree round glitter blast centered around the click pointer", () => {
    const state = createPointerSparkleState();
    const rng = seededRng(101);
    emitClickRoundBlast(state, 320, 240, rng);

    expect(state.particles).toHaveLength(CLICK_BLAST_COUNT);
    expect(state.rings).toHaveLength(1);
    expect(state.rings[0]).toMatchObject({ x: 320, y: 240 });

    // Particles should radiate into all four quadrants around the click point
    const quadrants = new Set(
      state.particles.map((p) => `${p.vx >= 0 ? "+" : "-"}${p.vy >= 0 ? "+" : "-"}`),
    );
    expect(quadrants.size).toBe(4);
  });

  it("creates a tapered shooting-star trail and sheds stardust when the cursor moves", () => {
    const state = createPointerSparkleState();
    const rng = seededRng(7);

    recordPointerMove(state, 100, 100, rng);
    recordPointerMove(state, 150, 115, rng);
    recordPointerMove(state, 220, 140, rng);

    expect(state.hasCursor).toBe(true);
    expect(state.cursorX).toBe(220);
    expect(state.cursorY).toBe(140);
    expect(state.trail.length).toBeGreaterThanOrEqual(4);
    expect(state.trail.length).toBeLessThanOrEqual(MAX_TRAIL_POINTS);
    expect(state.particles.length).toBeGreaterThan(0);
  });

  it("ages out trail, rings, and glitters cleanly and signals idle when finished", () => {
    const state = createPointerSparkleState();
    const rng = seededRng(19);
    recordPointerMove(state, 200, 200, rng);
    emitClickRoundBlast(state, 200, 200, rng);

    expect(stepPointerSparkles(state, 0.016)).toBe(true);

    let active = true;
    for (let i = 0; i < 60; i++) {
      active = stepPointerSparkles(state, 0.05);
    }

    expect(active).toBe(false);
    expect(state.trail).toHaveLength(0);
    expect(state.rings).toHaveLength(0);
    expect(state.particles).toHaveLength(0);
  });

  it("caps active particles even under rapid repeated clicks", () => {
    const state = createPointerSparkleState();
    const rng = seededRng(3);
    for (let i = 0; i < 20; i++) {
      emitClickRoundBlast(state, 100 + i * 5, 100, rng);
    }
    expect(state.particles.length).toBeLessThanOrEqual(MAX_SPARKLE_PARTICLES);
  });

  it("resets the shooting-star trail on sudden large pointer jumps instead of drawing a line across the screen", () => {
    const state = createPointerSparkleState();
    const rng = seededRng(55);
    recordPointerMove(state, 100, 100, rng);
    recordPointerMove(state, 130, 110, rng);
    expect(state.trail.length).toBeGreaterThan(1);

    // Sudden jump of > 220px
    recordPointerMove(state, 900, 400, rng);
    expect(state.trail).toHaveLength(1);
    expect(state.trail[0]).toMatchObject({ x: 900, y: 400 });
  });
});
