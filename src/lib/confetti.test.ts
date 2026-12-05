import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const confettiMock = vi.hoisted(() => vi.fn());
vi.mock("canvas-confetti", () => ({ default: confettiMock }));

import { triggerConfetti, triggerGoldenShower } from "./confetti";

describe("confetti", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    confettiMock.mockClear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("triggerConfetti fires a centre blast immediately", () => {
    triggerConfetti();
    expect(confettiMock).toHaveBeenCalledTimes(1);
    expect(confettiMock.mock.calls[0][0]).toMatchObject({ particleCount: 80 });
  });

  it("triggerConfetti then fires the left and right cannons", () => {
    triggerConfetti();
    vi.advanceTimersByTime(500);
    expect(confettiMock).toHaveBeenCalledTimes(3);
    const origins = confettiMock.mock.calls.map((c) => c[0].origin);
    expect(origins).toContainEqual({ x: 0, y: 0.7 });
    expect(origins).toContainEqual({ x: 1, y: 0.7 });
  });

  it("uses the invitation's gold and emerald palette", () => {
    triggerConfetti();
    expect(confettiMock.mock.calls[0][0].colors).toEqual(
      expect.arrayContaining(["#C5A059", "#E5CD8B", "#132E22"]),
    );
  });

  it("triggerGoldenShower fires from both sides straight away", () => {
    vi.stubGlobal("requestAnimationFrame", vi.fn());
    triggerGoldenShower();
    expect(confettiMock).toHaveBeenCalledTimes(2);
    const origins = confettiMock.mock.calls.map((c) => c[0].origin);
    expect(origins).toContainEqual({ x: 0 });
    expect(origins).toContainEqual({ x: 1 });
    vi.unstubAllGlobals();
  });
});
