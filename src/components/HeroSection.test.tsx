import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import HeroSection from "./HeroSection";

const { triggerConfetti } = vi.hoisted(() => ({ triggerConfetti: vi.fn() }));
vi.mock("@/lib/confetti", () => ({
  triggerConfetti,
  triggerGoldenShower: vi.fn(),
}));

describe("HeroSection", () => {
  beforeEach(() => {
    triggerConfetti.mockClear();
    vi.restoreAllMocks();
  });

  it("invites guests in one sentence that starts 'Together with our families' (lower-case 'our')", () => {
    render(<HeroSection />);
    expect(
      screen.getByText(
        "Together with our families, we joyfully invite you to celebrate our wedding",
      ),
    ).toBeInTheDocument();
    expect(screen.queryByText(/their families/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Together with Our families/)).not.toBeInTheDocument();
  });

  it("keeps the opening screen light: no divider ornaments and no boxed pills", () => {
    const { container } = render(<HeroSection />);
    expect(container.querySelector(".glass-card")).not.toBeInTheDocument();
    expect(container.querySelector("svg path[d^='M12 2C9 6']")).not.toBeInTheDocument();
  });

  it("reads names, then the invitation sentence, then the date", () => {
    const { container } = render(<HeroSection />);
    const text = container.textContent ?? "";
    const order = [
      "Arun Marshlin",
      "and",
      "Gnana Bensiya",
      "Together with our families, we joyfully invite you to celebrate our wedding",
      "Saturday, January 16, 2027",
      "Illikkal Convention Center, Kerala",
    ].map((s) => text.indexOf(s, text.indexOf("Arun Marshlin")));
    expect(order.every((i) => i >= 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });

  it("shows both names as headings", () => {
    render(<HeroSection />);
    expect(screen.getByRole("heading", { name: "Arun Marshlin" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Gnana Bensiya" })).toBeInTheDocument();
  });

  it("keeps the date and the time each on one line, so '11:30 AM' never splits", () => {
    render(<HeroSection />);
    const date = screen.getByText("Saturday, January 16, 2027");
    const time = screen.getByText("11:30 AM");
    expect(date).toHaveClass("whitespace-nowrap");
    expect(time).toHaveClass("whitespace-nowrap");
    // they are siblings, so the browser may wrap between them but never inside either
    expect(date.parentElement).toBe(time.parentElement);
  });

  it("links the venue line to Google Maps in a new tab", () => {
    render(<HeroSection />);
    const link = screen.getByRole("link", { name: /Illikkal Convention Center, Kerala/ });
    expect(link).toHaveAttribute("href", "https://maps.app.goo.gl/egGVsMvbf6EXfVQk6?g_st=ac");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
  });

  it("'Save the Date' fires confetti and opens Google Calendar safely", async () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    render(<HeroSection />);

    await userEvent.click(screen.getByRole("button", { name: /Save the Date/ }));

    expect(triggerConfetti).toHaveBeenCalledTimes(1);
    expect(open).toHaveBeenCalledTimes(1);
    const [url, target, features] = open.mock.calls[0];
    expect(String(url)).toContain("calendar.google.com");
    expect(String(url)).toContain("20270116");
    expect(target).toBe("_blank");
    expect(features).toBe("noopener,noreferrer");
  });

  it("tells visitors to scroll: a 'Scroll Down' button with an arrow", () => {
    render(<HeroSection />);
    const cue = screen.getByRole("button", { name: "Scroll down to the invitation" });
    expect(cue).toHaveTextContent("Scroll Down");
    expect(cue.querySelector("svg")).toBeInTheDocument();
  });

  describe("floating scroll cue", () => {
    const scrollTo = (y: number) =>
      act(() => {
        Object.defineProperty(window, "scrollY", { value: y, configurable: true });
        window.dispatchEvent(new Event("scroll"));
      });

    afterEach(() => scrollTo(0));

    it("is pinned to the bottom of the screen, above the page content", () => {
      render(<HeroSection />);
      const cue = screen.getByTestId("scroll-cue");
      expect(cue).toHaveClass("fixed", "z-40");
      expect(cue.className).toMatch(/bottom-\[max\(1rem,env\(safe-area-inset-bottom\)\)\]/);
      // not inside the hero's flow, so a short phone screen can't push it off-screen
      expect(cue).toHaveClass("left-1/2", "-translate-x-1/2");
    });

    it("sits under the envelope overlay (z-index 100) so it isn't shown on the envelope", () => {
      render(<HeroSection />);
      const z = Number(/z-(\d+)/.exec(screen.getByTestId("scroll-cue").className)?.[1]);
      expect(z).toBeLessThan(100);
    });

    it("is visible and clickable at the top of the page", () => {
      render(<HeroSection />);
      const cue = screen.getByTestId("scroll-cue");
      expect(cue).toHaveAttribute("data-visible", "true");
      expect(cue).not.toHaveClass("pointer-events-none");
    });

    it("fades away (and stops catching taps) once the visitor scrolls", () => {
      render(<HeroSection />);
      scrollTo(300);

      const cue = screen.getByTestId("scroll-cue");
      expect(cue).toHaveAttribute("data-visible", "false");
      expect(cue).toHaveClass("pointer-events-none");
      expect(cue).toHaveAttribute("aria-hidden", "true");
    });

    it("tolerates a tiny scroll (bounce / rubber-banding) without hiding", () => {
      render(<HeroSection />);
      scrollTo(30);
      expect(screen.getByTestId("scroll-cue")).toHaveAttribute("data-visible", "true");
    });

    it("comes back when the visitor returns to the top", () => {
      render(<HeroSection />);
      scrollTo(500);
      scrollTo(0);
      expect(screen.getByTestId("scroll-cue")).toHaveAttribute("data-visible", "true");
    });

    it("stops listening to scroll when the hero is removed", () => {
      const remove = vi.spyOn(window, "removeEventListener");
      const { unmount } = render(<HeroSection />);
      unmount();
      expect(remove).toHaveBeenCalledWith("scroll", expect.any(Function));
    });

    it("leaves room at the bottom of the hero so content never hides behind the cue", () => {
      const { container } = render(<HeroSection />);
      expect(container.querySelector("section")).toHaveClass("pb-28");
    });

    it("tightens the hero on short screens (<= 780px tall) so it fits above the cue", () => {
      const { container } = render(<HeroSection />);
      expect(container.querySelector("section")?.className).toContain(
        "[@media(max-height:780px)]:pb-24",
      );
    });

    it("has a soft backdrop that shows and hides together with the cue and never blocks taps", () => {
      render(<HeroSection />);
      const fade = screen.getByTestId("scroll-cue-fade");
      expect(fade).toHaveClass("fixed", "pointer-events-none", "opacity-100");

      scrollTo(400);
      expect(fade).toHaveClass("opacity-0");
      expect(fade).not.toHaveClass("opacity-100");
    });
  });

  it("the scroll cue scrolls smoothly to the hosts section", async () => {
    const scrollIntoView = vi.fn();
    const target = document.createElement("div");
    target.id = "hosts-section";
    target.scrollIntoView = scrollIntoView;
    document.body.appendChild(target);

    render(<HeroSection />);
    await userEvent.click(screen.getByRole("button", { name: "Scroll down to the invitation" }));

    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth" });
    target.remove();
  });

  it("the scroll cue does nothing (and doesn't crash) if the target is missing", async () => {
    render(<HeroSection />);
    await expect(
      userEvent.click(screen.getByRole("button", { name: "Scroll down to the invitation" })),
    ).resolves.not.toThrow();
  });
});
