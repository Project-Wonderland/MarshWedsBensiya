import { act, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import CountdownSection from "./CountdownSection";

const { triggerConfetti, triggerGoldenShower } = vi.hoisted(() => ({
  triggerConfetti: vi.fn(),
  triggerGoldenShower: vi.fn(),
}));
vi.mock("@/lib/confetti", () => ({ triggerConfetti, triggerGoldenShower }));

const unitValue = (label: string) =>
  within(screen.getByText(label).parentElement as HTMLElement).getByText(/^\d+$/).textContent;

describe("CountdownSection", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    triggerConfetti.mockClear();
    triggerGoldenShower.mockClear();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("shows the heading and intro copy", () => {
    vi.setSystemTime(new Date("2026-12-06T10:00:00"));
    render(<CountdownSection />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(/Until We Say .*I Do/);
    expect(screen.getByText("Counting Down The Moments")).toBeInTheDocument();
  });

  it("counts days, hours, minutes and seconds to midnight 16 Jan 2027", () => {
    // exactly 10 days, 2 hours, 3 minutes, 4 seconds before the target
    vi.setSystemTime(new Date("2027-01-05T21:56:56"));
    render(<CountdownSection />);

    expect(unitValue("Days")).toBe("10");
    expect(unitValue("Hours")).toBe("02");
    expect(unitValue("Minutes")).toBe("03");
    expect(unitValue("Seconds")).toBe("04");
  });

  it("zero-pads single digits", () => {
    vi.setSystemTime(new Date("2027-01-15T23:59:55"));
    render(<CountdownSection />);
    expect(unitValue("Days")).toBe("00");
    expect(unitValue("Hours")).toBe("00");
    expect(unitValue("Minutes")).toBe("00");
    expect(unitValue("Seconds")).toBe("05");
  });

  it("ticks every second", () => {
    vi.setSystemTime(new Date("2027-01-15T23:59:55"));
    render(<CountdownSection />);
    expect(unitValue("Seconds")).toBe("05");

    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(unitValue("Seconds")).toBe("03");
  });

  it("shows the celebration message once the day arrives", () => {
    vi.setSystemTime(new Date("2027-01-16T08:00:00"));
    render(<CountdownSection />);

    expect(screen.getByText(/Today is the Joyous Day/)).toBeInTheDocument();
    expect(screen.queryByText("Days")).not.toBeInTheDocument();
  });

  it("flips to the celebration message when the clock passes the target", () => {
    vi.setSystemTime(new Date("2027-01-15T23:59:58"));
    render(<CountdownSection />);
    expect(screen.getByText("Days")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(screen.getByText(/Today is the Joyous Day/)).toBeInTheDocument();
  });

  it("'Send Confetti Shower' fires both confetti effects", () => {
    vi.setSystemTime(new Date("2026-12-06T10:00:00"));
    render(<CountdownSection />);

    act(() => {
      screen.getByRole("button", { name: /Send Confetti Shower/ }).click();
    });

    expect(triggerConfetti).toHaveBeenCalledTimes(1);
    expect(triggerGoldenShower).toHaveBeenCalledTimes(1);
  });

  it("'Save the Date' fires confetti and opens a prefilled Google Calendar event safely", () => {
    vi.setSystemTime(new Date("2026-12-06T10:00:00"));
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    render(<CountdownSection />);

    act(() => {
      screen.getByRole("button", { name: /Save the Date/ }).click();
    });

    expect(triggerConfetti).toHaveBeenCalledTimes(1);
    expect(open).toHaveBeenCalledTimes(1);
    const [url, target, features] = open.mock.calls[0];
    expect(String(url)).toContain("calendar.google.com");
    expect(String(url)).toContain("20270116");
    expect(target).toBe("_blank");
    expect(features).toBe("noopener,noreferrer");
    open.mockRestore();
  });

  it("has no separate 'Google Calendar' link", () => {
    vi.setSystemTime(new Date("2026-12-06T10:00:00"));
    render(<CountdownSection />);
    expect(screen.queryByRole("link", { name: /Google Calendar/ })).not.toBeInTheDocument();
    expect(screen.queryByText("Google Calendar")).not.toBeInTheDocument();
  });
});
