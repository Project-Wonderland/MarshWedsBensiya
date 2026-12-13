import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  computePieceShading,
  createBurstPieces,
  createShowerPieces,
  DEFAULT_BURST_COUNT,
  DEFAULT_SHOWER_COUNT,
  stepConfettiPieces,
  WEDDING_CONFETTI_SWATCHES,
} from "./confettiPhysics";
import { resetConfetti, triggerConfetti, triggerGoldenShower } from "./confetti";

function seededRng(seed = 2027) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

describe("realistic wedding confetti physics", () => {
  it("keeps burst and shower counts restrained and refined (never messy)", () => {
    const burst = createBurstPieces(1440, 900, undefined, seededRng(1));
    const shower = createShowerPieces(1440, 900, undefined, seededRng(2));

    expect(burst).toHaveLength(DEFAULT_BURST_COUNT);
    expect(shower).toHaveLength(DEFAULT_SHOWER_COUNT);
    expect(burst.length + shower.length).toBeLessThanOrEqual(75);
  });

  it("uses the invitation's gold foil, ivory silk, and forest emerald palette", () => {
    const allowed = new Set(WEDDING_CONFETTI_SWATCHES.map((s) => s.color));
    const pieces = [
      ...createBurstPieces(1280, 800, 40, seededRng(3)),
      ...createShowerPieces(1280, 800, 40, seededRng(4)),
    ];

    expect(pieces.every((p) => allowed.has(p.color))).toBe(true);
    expect(pieces.some((p) => p.color === "#C5A059" || p.color === "#E5CD8B")).toBe(true);
    expect(pieces.some((p) => p.color === "#132E22")).toBe(true);
  });

  it("simulates 3D tumbling foreshortening and metallic specular sheen", () => {
    const [piece] = createBurstPieces(1280, 800, 1, seededRng(5));
    piece.metallic = true;
    piece.age = 0.5;

    piece.pitch = 0;
    piece.roll = 0;
    const flat = computePieceShading(piece);

    piece.pitch = Math.PI * 0.48;
    const edgeOn = computePieceShading(piece);

    expect(flat.scaleY).toBeGreaterThan(edgeOn.scaleY);
    expect(edgeOn.scaleY).toBeGreaterThanOrEqual(0.14);
    expect(flat.fillColor).toBe(piece.color);
  });

  it("decelerates launch impulse via air drag and expires pieces gracefully", () => {
    const pieces = createBurstPieces(1280, 800, 12, seededRng(9));
    pieces.forEach((p) => {
      p.age = 0;
    });
    const initialMaxAbsVx = Math.max(...pieces.map((p) => Math.abs(p.vx)));

    let current = pieces;
    for (let i = 0; i < 30; i++) {
      current = stepConfettiPieces(current, 0.04, 800);
    }
    const laterMaxAbsVx = Math.max(...current.map((p) => Math.abs(p.vx)));
    expect(laterMaxAbsVx).toBeLessThan(initialMaxAbsVx * 0.25);

    for (let i = 0; i < 200; i++) {
      current = stepConfettiPieces(current, 0.05, 800);
    }
    expect(current).toHaveLength(0);
  });
});

describe("confetti canvas triggers", () => {
  beforeEach(() => {
    resetConfetti();
    vi.stubGlobal("requestAnimationFrame", vi.fn(() => 1));
    vi.stubGlobal("cancelAnimationFrame", vi.fn());
  });

  afterEach(() => {
    resetConfetti();
    vi.unstubAllGlobals();
  });

  it("triggerConfetti and triggerGoldenShower run cleanly without throwing", () => {
    expect(() => triggerConfetti()).not.toThrow();
    expect(() => triggerGoldenShower()).not.toThrow();
  });
});
