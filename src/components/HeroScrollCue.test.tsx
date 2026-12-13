import { render, screen } from "@testing-library/react";
import { createElement, forwardRef } from "react";
import { describe, expect, it, vi } from "vitest";

type Props = Record<string, unknown>;
const arrowProps: { current: Props | null } = { current: null };

// Render motion elements as plain DOM and keep the props of the scroll arrow,
// so the bounce animation's keyframes can be checked.
vi.mock("framer-motion", () => {
  const MOTION_ONLY = new Set(["initial", "animate", "whileInView", "viewport", "transition"]);
  const cache = new Map<string, unknown>();
  const motion = new Proxy(
    {},
    {
      get: (_t, tag: string) => {
        if (!cache.has(tag)) {
          cache.set(
            tag,
            forwardRef<HTMLElement, Props>(function MotionStub(props, ref) {
              if (props["data-testid"] === "scroll-arrow") arrowProps.current = props;
              const dom: Props = {};
              for (const [k, v] of Object.entries(props)) if (!MOTION_ONLY.has(k)) dom[k] = v;
              return createElement(tag, { ...dom, ref });
            }),
          );
        }
        return cache.get(tag);
      },
    },
  );
  return { motion };
});

import HeroSection from "./HeroSection";

describe("Hero scroll arrow cue", () => {
  it("renders the scroll button arrow without the 'Scroll Down' text label", () => {
    render(<HeroSection />);
    expect(screen.getByRole("button", { name: "Scroll down to the invitation" })).toBeInTheDocument();
    expect(screen.queryByText("Scroll Down")).not.toBeInTheDocument();
    expect(screen.queryByText("Scroll to Explore")).not.toBeInTheDocument();
  });

  it("makes the arrow hop down and back up, repeating forever", () => {
    render(<HeroSection />);
    const animate = arrowProps.current?.animate as { y: number[] };
    const transition = arrowProps.current?.transition as {
      repeat: number;
      duration: number;
    };

    expect(animate.y[0]).toBe(0); // rests at the top
    expect(Math.max(...animate.y)).toBeGreaterThanOrEqual(8); // clearly visible jump
    expect(animate.y[animate.y.length - 1]).toBe(0); // returns to the start: a loop
    expect(transition.repeat).toBe(Infinity);
    expect(transition.duration).toBeLessThan(2); // lively, not sluggish
  });
});
