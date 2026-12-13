import { describe, expect, it } from "vitest";
import {
  createInitialPetals,
  getPetalBudget,
  stepPetal,
  type PointerState,
} from "./petals";

describe("petals physics", () => {
  it("disables particles when reduced motion is enabled", () => {
    expect(
      getPetalBudget({ width: 1440, isTouch: false, reducedMotion: true }),
    ).toBe(0);
  });

  it("scales particle budgets down for mobile and touch devices", () => {
    const desktop = getPetalBudget({
      width: 1440,
      isTouch: false,
      reducedMotion: false,
      density: "stage",
    });
    const mobile = getPetalBudget({
      width: 390,
      isTouch: true,
      reducedMotion: false,
      density: "stage",
    });

    expect(desktop).toBeGreaterThan(mobile);
    expect(mobile).toBeGreaterThan(0);
    expect(mobile).toBeLessThanOrEqual(12);
  });

  it("creates deterministic petals within viewport bounds", () => {
    const first = createInitialPetals(10, { width: 1200, height: 800 }, 42);
    const second = createInitialPetals(10, { width: 1200, height: 800 }, 42);

    expect(first).toEqual(second);
    expect(first).toHaveLength(10);
    for (const p of first) {
      expect(p.x).toBeGreaterThanOrEqual(0);
      expect(p.x).toBeLessThanOrEqual(1200);
      expect(p.y).toBeGreaterThanOrEqual(0);
      expect(p.y).toBeLessThanOrEqual(800);
    }
  });

  it("deflects petals gently when the cursor passes nearby", () => {
    const [petal] = createInitialPetals(1, { width: 1000, height: 800 }, 7);
    const centered = { ...petal, x: 520, y: 400, vx: 0, vy: 0.4 };
    const idlePointer: PointerState = { x: 0, y: 0, vx: 0, vy: 0, active: false };
    const nearPointer: PointerState = { x: 480, y: 400, vx: 6, vy: 0, active: true };

    const calmNext = stepPetal(centered, { width: 1000, height: 800 }, idlePointer, 1);
    const breezyNext = stepPetal(centered, { width: 1000, height: 800 }, nearPointer, 1);

    expect(breezyNext.vx).toBeGreaterThan(calmNext.vx);
    expect(breezyNext.x).toBeGreaterThan(calmNext.x);
  });

  it("wraps petals seamlessly back to the top once they fall past the bottom", () => {
    const [petal] = createInitialPetals(1, { width: 800, height: 600 }, 99);
    const atBottom = { ...petal, y: 650, vy: 1.2 };
    const next = stepPetal(
      atBottom,
      { width: 800, height: 600 },
      { x: 0, y: 0, vx: 0, vy: 0, active: false },
      1,
    );

    expect(next.y).toBeLessThan(0);
  });
});
