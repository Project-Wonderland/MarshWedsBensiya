import { describe, expect, it } from "vitest";
import * as envelope from "./envelope";

describe("envelope shared constants", () => {
  it("exposes the event the seal dispatches to start the music", () => {
    expect(envelope.INVITATION_OPEN_EVENT).toBe("invitation:open");
  });

  it("does not export any 'seen this session' persistence: the envelope shows on every load", () => {
    expect(Object.keys(envelope)).toEqual(["INVITATION_OPEN_EVENT"]);
  });
});
