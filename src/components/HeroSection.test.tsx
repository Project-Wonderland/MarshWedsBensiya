import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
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

  it("greets guests with 'Together with our families' (lower-case 'our')", () => {
    render(<HeroSection />);
    expect(screen.getByText("Together with our families")).toBeInTheDocument();
    expect(screen.queryByText(/their families/i)).not.toBeInTheDocument();
    expect(screen.queryByText("Together with Our families")).not.toBeInTheDocument();
  });

  it("shows both names as headings", () => {
    render(<HeroSection />);
    expect(screen.getByRole("heading", { name: "Arun Marshlin" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Gnana Bensiya" })).toBeInTheDocument();
  });

  it("keeps the date and the time each on one line, so '11:30 AM' never splits", () => {
    render(<HeroSection />);
    const date = screen.getByText("Saturday, January 16, 2027 -");
    const time = screen.getByText("Time: 11:30 AM");
    expect(date).toHaveClass("whitespace-nowrap");
    expect(time).toHaveClass("whitespace-nowrap");
    // they are siblings, so the browser may wrap between them but never inside either
    expect(date.parentElement).toBe(time.parentElement);
  });

  it("links the venue pill to Google Maps in a new tab", () => {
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
