/**
 * Regression test for: "text animation only appears the first time I scroll down;
 * scrolling back up and down again, nothing animates".
 *
 * framer-motion replays a `whileInView` animation each time the element re-enters
 * the viewport only when `viewport.once` is false. framer-motion is mocked here so we
 * can read the props each section really passes.
 */
import { render } from "@testing-library/react";
import { createElement, forwardRef } from "react";
import { describe, expect, it, vi } from "vitest";

type MotionProps = Record<string, unknown> & { viewport?: { once?: boolean } };
const seen: MotionProps[] = [];

vi.mock("framer-motion", () => {
  const MOTION_ONLY = new Set([
    "initial",
    "animate",
    "whileInView",
    "whileHover",
    "whileTap",
    "viewport",
    "transition",
    "exit",
    "variants",
    "style",
    "layout",
  ]);
  const cache = new Map<string, unknown>();
  const motion = new Proxy(
    {},
    {
      get: (_t, tag: string) => {
        if (!cache.has(tag)) {
          cache.set(
            tag,
            forwardRef<HTMLElement, MotionProps>(function MotionStub(props, ref) {
              if (props.whileInView !== undefined) seen.push(props);
              const dom: Record<string, unknown> = {};
              for (const [k, v] of Object.entries(props)) if (!MOTION_ONLY.has(k)) dom[k] = v;
              return createElement(tag, { ...dom, ref });
            }),
          );
        }
        return cache.get(tag);
      },
    },
  );
  return {
    motion,
    useScroll: () => ({ scrollYProgress: { get: () => 0 } }),
    useSpring: (v: unknown) => v,
    useTransform: () => ({ get: () => "0%" }),
    useInView: () => true,
    AnimatePresence: ({ children }: { children: unknown }) => children,
  };
});

import CountdownSection from "./CountdownSection";
import DaySection from "./DaySection";
import HostsSection from "./HostsSection";
import RsvpSection from "./RsvpSection";
import VenueSection from "./VenueSection";

const sections = {
  HostsSection,
  CountdownSection,
  DaySection,
  VenueSection,
  RsvpSection,
};

describe("scroll animations replay every time they scroll into view", () => {
  for (const [name, Section] of Object.entries(sections)) {
    it(`${name}: every whileInView block has viewport.once === false`, () => {
      seen.length = 0;
      render(<Section />);

      expect(seen.length).toBeGreaterThan(0);
      for (const props of seen) {
        expect(props.viewport, "viewport prop must be set explicitly").toBeDefined();
        expect(props.viewport?.once).toBe(false);
      }
    });
  }
});
