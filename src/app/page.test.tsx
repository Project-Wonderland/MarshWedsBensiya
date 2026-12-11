import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { INVITATION_OPEN_EVENT } from "@/lib/envelope";
import Home from "./page";

// GSAP's timeline is covered in EnvelopeIntro.test.tsx; here a chainable stub is enough.
vi.mock("gsap", () => {
  const chain: unknown = new Proxy(() => chain, {
    get: (_t, prop) => (prop === "kill" || prop === "revert" ? () => undefined : chain),
    apply: () => chain,
  });
  return {
    default: {
      context: (fn: () => void) => {
        fn();
        return { revert: () => undefined, add: () => undefined };
      },
      to: () => chain,
      set: () => chain,
      timeline: () => chain,
    },
  };
});

const playMock = vi.fn<() => Promise<void>>();

describe("Home page (whole invitation)", () => {
  beforeEach(() => {
    playMock.mockReset().mockResolvedValue(undefined);
    vi.stubGlobal(
      "Audio",
      class {
        loop = false;
        volume = 1;
        src = "";
        play = playMock;
        pause = vi.fn();
      },
    );
    window.sessionStorage.clear();
    window.localStorage.clear();
  });

  it("renders the envelope first, before any other content", () => {
    const { container } = render(<Home />);
    const main = container.querySelector("main") as HTMLElement;
    const first = main.firstElementChild as HTMLElement;
    expect(first).toHaveAttribute("role", "dialog");
    expect(first).toHaveAccessibleName("Wedding invitation envelope");
  });

  it("shows the envelope on every load, even if the visitor has been here before", () => {
    window.sessionStorage.setItem("invitationSeen", "1");
    window.localStorage.setItem("invitationSeen", "1");

    const first = render(<Home />);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    first.unmount();

    render(<Home />); // simulates a refresh
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("includes every section of the invitation, in order", () => {
    const { container } = render(<Home />);
    const text = container.textContent ?? "";
    const order = [
      "A threefold cord cannot quickly be torn apart", // opening verse
      "Together with our families", // hero
      "Together in Love & Gratitude", // hosts
      "Until We Say", // countdown
      "Our Day", // timeline
      "Wedding Venue", // venue
      "#MarshlinWedsBensiya", // footer
    ].map((s) => text.indexOf(s));

    expect(order.every((i) => i >= 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });

  it("puts 'Our Day' straight after the countdown and before the venue", () => {
    const { container } = render(<Home />);
    const headings = Array.from(container.querySelectorAll("h2")).map((h) => h.textContent);
    const countdown = headings.findIndex((t) => t?.includes("Until We Say"));
    expect(headings[countdown + 1]).toBe("Our Day");
    expect(headings[countdown + 2]).toBe("Wedding Venue");
  });

  it("leaves out the RSVP section and the Guest Transit card", () => {
    const { container } = render(<Home />);
    expect(container.textContent).not.toMatch(/RSVP|Guest Transit/i);
  });

  it("does not play music until the seal is clicked", async () => {
    render(<Home />);
    expect(playMock).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole("button", { name: "Open the invitation" }));
    expect(playMock).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Mute Background Music" })).toBeInTheDocument();
  });

  it("keeps the music silent when the open event never fires", async () => {
    render(<Home />);
    await act(async () => {
      window.dispatchEvent(new Event("scroll"));
    });
    expect(playMock).not.toHaveBeenCalled();
    expect(INVITATION_OPEN_EVENT).toBe("invitation:open");
  });
});
