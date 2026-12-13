import { describe, expect, it } from "vitest";
import * as envelope from "./envelope";

describe("envelope shared constants", () => {
  it("exposes the event the seal dispatches to start the music", () => {
    expect(envelope.INVITATION_OPEN_EVENT).toBe("invitation:open");
  });

  it("does not export any 'seen this session' persistence: the envelope shows on every load", () => {
    expect(Object.keys(envelope).sort()).toEqual([
      "INVITATION_OPEN_EVENT",
      "computeEnvelopeFloralCompY",
    ]);
  });
});

describe("computeEnvelopeFloralCompY", () => {
  it("compensates vertical squash on mobile portrait when scaleY < scaleX", () => {
    const comp = envelope.computeEnvelopeFloralCompY(0.92, 0.29);
    expect(comp).toBeCloseTo(0.92 / 0.29, 5);
    expect(0.29 * comp).toBeCloseTo(0.92, 5);
  });

  it("leaves desktop and uniform scaling untouched (returns 1)", () => {
    expect(envelope.computeEnvelopeFloralCompY(0.435, 0.474)).toBe(1);
    expect(envelope.computeEnvelopeFloralCompY(1, 1)).toBe(1);
    expect(envelope.computeEnvelopeFloralCompY(0.5, 0.5)).toBe(1);
  });

  it("guards against invalid or non-positive scale inputs", () => {
    expect(envelope.computeEnvelopeFloralCompY(0, 0.5)).toBe(1);
    expect(envelope.computeEnvelopeFloralCompY(0.5, 0)).toBe(1);
    expect(envelope.computeEnvelopeFloralCompY(-1, 0.5)).toBe(1);
    expect(envelope.computeEnvelopeFloralCompY(Number.NaN, 0.5)).toBe(1);
  });
});
