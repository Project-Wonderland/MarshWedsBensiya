import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { INVITATION_OPEN_EVENT } from "@/lib/envelope";

// GSAP is replaced by a recorder so the tests are instant and deterministic. We can still
// assert what the envelope animates, and fire the timeline's onComplete ourselves.
type TimelineCall = { method: string; args: unknown[] };
type FakeTimeline = {
  vars: { onComplete?: () => void };
  calls: TimelineCall[];
  to: (...args: unknown[]) => FakeTimeline;
  set: (...args: unknown[]) => FakeTimeline;
  call: (...args: unknown[]) => FakeTimeline;
};
type FakeTween = { target: unknown; vars: Record<string, unknown>; kill: ReturnType<typeof vi.fn> };
type FakeContext = { add: ReturnType<typeof vi.fn>; revert: ReturnType<typeof vi.fn> };

const rec = vi.hoisted(() => ({
  timelines: [] as unknown[],
  tweens: [] as unknown[],
  contexts: [] as unknown[],
}));
const timelines = () => rec.timelines as FakeTimeline[];
const tweens = () => rec.tweens as FakeTween[];
const contexts = () => rec.contexts as FakeContext[];

vi.mock("gsap", () => {
  const to = vi.fn((target: unknown, vars: Record<string, unknown>) => {
    const tween = { target, vars, kill: vi.fn() };
    rec.tweens.push(tween);
    return tween;
  });
  const timeline = vi.fn((vars: FakeTimeline["vars"]) => {
    const calls: TimelineCall[] = [];
    const tl = { vars, calls } as FakeTimeline;
    for (const method of ["to", "set", "call"] as const) {
      tl[method] = (...args: unknown[]) => {
        calls.push({ method, args });
        return tl;
      };
    }
    rec.timelines.push(tl);
    return tl;
  });
  const context = vi.fn((fn?: () => void) => {
    fn?.();
    const ctx = { add: vi.fn((f: () => void) => f()), revert: vi.fn() };
    rec.contexts.push(ctx);
    return ctx;
  });
  const api = { to, timeline, context, registerPlugin: vi.fn() };
  return { default: api, ...api };
});

import EnvelopeIntro from "./EnvelopeIntro";

function mockReducedMotion(matches: boolean) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
}

const openSeal = () => screen.getByRole("button", { name: "Open the invitation" });

describe("EnvelopeIntro: before the visitor clicks", () => {
  beforeEach(() => {
    rec.timelines.length = 0;
    rec.tweens.length = 0;
    rec.contexts.length = 0;
  });

  it("shows only the envelope, the wax seal and the press indicator", () => {
    render(<EnvelopeIntro />);
    expect(screen.getByRole("dialog", { name: "Wedding invitation envelope" })).toBeInTheDocument();
    expect(openSeal()).toBeInTheDocument();
    expect(screen.getByText("Press here")).toBeInTheDocument();
    // No headings, names, dates or extra buttons on the envelope.
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    expect(screen.getAllByRole("button")).toHaveLength(1);
  });

  it("makes the whole seal the click target", () => {
    render(<EnvelopeIntro />);
    const seal = openSeal();
    expect(seal.tagName).toBe("BUTTON");
    expect(seal.querySelector("svg")).not.toBeNull();
    expect(seal).toContainElement(seal.querySelector("svg") as SVGElement);
  });

  it("engraves the initials A | B on the seal", () => {
    render(<EnvelopeIntro />);
    const letters = Array.from(openSeal().querySelectorAll("text")).map((t) => t.textContent);
    expect(letters).toContain("A");
    expect(letters).toContain("B");
    expect(openSeal().querySelector("rect")).not.toBeNull(); // the "|" bar
  });

  it("keeps the page from scrolling while the envelope is closed", () => {
    render(<EnvelopeIntro />);
    expect(document.documentElement.style.overflow).toBe("hidden");
    expect(document.body.style.overflow).toBe("hidden");
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "instant" });
  });

  it("bobs the press indicator ~10px up and down, smoothly and forever", () => {
    render(<EnvelopeIntro />);
    const bob = tweens().find((t) => t.vars.yoyo);
    expect(bob).toBeDefined();
    expect(bob?.vars).toMatchObject({
      y: -10,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  });

  it("does not bob when the visitor prefers reduced motion", () => {
    mockReducedMotion(true);
    render(<EnvelopeIntro />);
    expect(tweens()).toHaveLength(0);
  });

  it("never opens by itself, however long it is left alone", () => {
    vi.useFakeTimers();
    const opened = vi.fn();
    window.addEventListener(INVITATION_OPEN_EVENT, opened);

    render(<EnvelopeIntro />);
    act(() => {
      vi.advanceTimersByTime(60_000);
    });

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(timelines()).toHaveLength(0);
    expect(opened).not.toHaveBeenCalled();
    expect(document.documentElement.style.overflow).toBe("hidden");
    window.removeEventListener(INVITATION_OPEN_EVENT, opened);
  });

  it("does not open on scroll, wheel, touch or key presses", async () => {
    const opened = vi.fn();
    window.addEventListener(INVITATION_OPEN_EVENT, opened);
    render(<EnvelopeIntro />);

    window.dispatchEvent(new Event("scroll"));
    window.dispatchEvent(new Event("wheel"));
    window.dispatchEvent(new Event("touchmove"));
    await userEvent.keyboard("{Enter}{ }");

    expect(timelines()).toHaveLength(0);
    expect(opened).not.toHaveBeenCalled();
    window.removeEventListener(INVITATION_OPEN_EVENT, opened);
  });

  it("shows again on every load: nothing is remembered between visits", () => {
    window.sessionStorage.setItem("marsh-envelope-seen", "1");
    window.localStorage.setItem("marsh-envelope-seen", "1");

    const first = render(<EnvelopeIntro />);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    first.unmount();

    // A refresh is a fresh mount: the envelope is back.
    render(<EnvelopeIntro />);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(openSeal()).toBeInTheDocument();

    window.sessionStorage.clear();
    window.localStorage.clear();
  });

  it("never writes to browser storage", () => {
    const setItem = vi.spyOn(Storage.prototype, "setItem");
    render(<EnvelopeIntro />);
    expect(setItem).not.toHaveBeenCalled();
    setItem.mockRestore();
  });
});

describe("EnvelopeIntro: when the visitor clicks the seal", () => {
  beforeEach(() => {
    rec.timelines.length = 0;
    rec.tweens.length = 0;
    rec.contexts.length = 0;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("starts the music right away via the open event, exactly once", async () => {
    const opened = vi.fn();
    window.addEventListener(INVITATION_OPEN_EVENT, opened);
    render(<EnvelopeIntro />);

    await userEvent.click(openSeal());
    // The seal stops accepting pointer events once pressed; fire the event directly
    // too, to prove the handler itself is also guarded against repeats.
    fireEvent.click(openSeal());
    fireEvent.click(openSeal());

    expect(opened).toHaveBeenCalledTimes(1);
    expect(timelines()).toHaveLength(1);
    window.removeEventListener(INVITATION_OPEN_EVENT, opened);
  });

  it("can be opened from the keyboard too", async () => {
    const opened = vi.fn();
    window.addEventListener(INVITATION_OPEN_EVENT, opened);
    render(<EnvelopeIntro />);

    openSeal().focus();
    await userEvent.keyboard("{Enter}");

    expect(opened).toHaveBeenCalledTimes(1);
    window.removeEventListener(INVITATION_OPEN_EVENT, opened);
  });

  it("also opens when the visitor clicks the 'Press here' prompt beneath the seal", async () => {
    const opened = vi.fn();
    window.addEventListener(INVITATION_OPEN_EVENT, opened);
    render(<EnvelopeIntro />);

    await userEvent.click(screen.getByText("Press here"));

    expect(opened).toHaveBeenCalledTimes(1);
    expect(timelines()).toHaveLength(1);
    window.removeEventListener(INVITATION_OPEN_EVENT, opened);
  });

  it("stops the press indicator bobbing", async () => {
    render(<EnvelopeIntro />);
    const bob = tweens().find((t) => t.vars.yoyo);
    await userEvent.click(openSeal());
    expect(bob?.kill).toHaveBeenCalled();
  });

  it("plays the opening in order: seal, indicator, flap, card, then the page reveal", async () => {
    render(<EnvelopeIntro />);
    await userEvent.click(openSeal());

    const [timeline] = timelines();
    // Order is judged by each step's start time (the timeline's position argument),
    // which does not depend on layout sizes that jsdom doesn't have.
    const startOf = (predicate: (v: Record<string, unknown>) => boolean) => {
      const call = timeline.calls.find((c) => predicate((c.args[1] ?? {}) as Record<string, unknown>));
      expect(call, "expected timeline step to exist").toBeDefined();
      return call?.args[2] as number;
    };

    const sealPress = startOf((v) => v.scale === 0.93);
    const indicatorOut = startOf((v) => v.autoAlpha === 0 && v.y === 8);
    const flapOpen = startOf((v) => v.rotationX === 180);
    const cardRise = startOf((v) => v.ease === "power3.inOut" && v.duration === 1.4);
    const cardForward = startOf((v) => typeof v.boxShadow === "string");
    const fadeToPage = startOf((v) => v.opacity === 0 && v.duration === 0.7);

    expect(sealPress).toBe(0);
    expect(indicatorOut).toBeGreaterThan(sealPress);
    expect(flapOpen).toBeGreaterThan(indicatorOut);
    expect(cardRise).toBeGreaterThan(flapOpen);
    expect(cardForward).toBeGreaterThan(cardRise);
    expect(fadeToPage).toBeGreaterThan(cardForward);
    expect(timeline.calls.length).toBeGreaterThan(10);
  });

  it("hands the invitation back to the visitor before the fade ends, so they can scroll", async () => {
    render(<EnvelopeIntro />);
    await userEvent.click(openSeal());

    const [timeline] = timelines();
    const handOver = timeline.calls.find((c) => c.method === "call");
    expect(handOver).toBeDefined();

    act(() => {
      (handOver?.args[0] as () => void)();
    });
    expect(document.documentElement.style.overflow).toBe("");
    expect(screen.getByRole("dialog")).toHaveStyle({ pointerEvents: "none" });
  });

  it("removes the envelope once the animation finishes and leaves normal scrolling", async () => {
    render(<EnvelopeIntro />);
    await userEvent.click(openSeal());

    act(() => {
      timelines()[0].vars.onComplete?.();
    });

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(document.documentElement.style.overflow).toBe("");
    expect(document.body.style.overflow).toBe("");
  });

  it("uses a simple fade (no 3D timeline) for visitors who prefer reduced motion", async () => {
    mockReducedMotion(true);
    render(<EnvelopeIntro />);
    await userEvent.click(openSeal());

    expect(timelines()).toHaveLength(0);
    const fade = tweens().find((t) => t.vars.opacity === 0);
    expect(fade).toBeDefined();

    act(() => {
      (fade?.vars.onComplete as () => void)();
    });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(document.documentElement.style.overflow).toBe("");
  });

  it("still opens cleanly when history.scrollRestoration throws in a restricted iframe", async () => {
    const desc = Object.getOwnPropertyDescriptor(window.history, "scrollRestoration");
    Object.defineProperty(window.history, "scrollRestoration", {
      configurable: true,
      get: () => "auto",
      set: () => {
        throw new Error("SecurityError");
      },
    });
    try {
      render(<EnvelopeIntro />);
      await userEvent.click(openSeal());
      expect(timelines()).toHaveLength(1);

      act(() => {
        timelines()[0].vars.onComplete?.();
      });
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    } finally {
      if (desc) {
        Object.defineProperty(window.history, "scrollRestoration", desc);
      } else {
        delete (window.history as { scrollRestoration?: ScrollRestoration }).scrollRestoration;
      }
    }
  });
});

describe("EnvelopeIntro: cleanup", () => {
  beforeEach(() => {
    rec.timelines.length = 0;
    rec.tweens.length = 0;
    rec.contexts.length = 0;
  });

  it("reverts every animation and unlocks scrolling when unmounted", () => {
    const { unmount } = render(<EnvelopeIntro />);
    expect(document.documentElement.style.overflow).toBe("hidden");

    unmount();

    expect(contexts().every((c) => c.revert.mock.calls.length > 0)).toBe(true);
    expect(document.documentElement.style.overflow).toBe("");
    expect(document.body.style.overflow).toBe("");
  });

  it("restores the browser's scroll restoration setting", () => {
    window.history.scrollRestoration = "auto";
    const { unmount } = render(<EnvelopeIntro />);
    expect(window.history.scrollRestoration).toBe("manual");
    unmount();
    expect(window.history.scrollRestoration).toBe("auto");
  });
});
