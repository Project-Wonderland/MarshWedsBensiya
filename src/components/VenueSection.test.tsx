import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import VenueSection from "./VenueSection";

const MAPS_URL = "https://maps.app.goo.gl/egGVsMvbf6EXfVQk6?g_st=ac";

describe("VenueSection", () => {
  it("shows the venue name and address", () => {
    render(<VenueSection />);
    expect(screen.getByRole("heading", { level: 2, name: "Wedding Venue" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "Illikkal Convention Center" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Chudalappara, Puthuparamba Rd")).toBeInTheDocument();
    expect(screen.getByText(/Kerala 676501/)).toBeInTheDocument();
  });

  it("no longer shows the Guest Transit Reference card", () => {
    const { container } = render(<VenueSection />);
    expect(screen.queryByText(/Guest Transit Reference/i)).not.toBeInTheDocument();
    expect(container.textContent).not.toMatch(/Calicut|Airport|Railway|NH66/i);
  });

  it("opens Google Maps in a new tab, safely", () => {
    render(<VenueSection />);
    const link = screen.getByRole("link", { name: /Open in Google Maps/i });
    expect(link).toHaveAttribute("href", MAPS_URL);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
  });

  it("copies the full address to the clipboard and confirms it", async () => {
    const user = userEvent.setup();
    const writeText = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
    render(<VenueSection />);

    await user.click(screen.getByRole("button", { name: /Copy Address/i }));

    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("Illikkal Convention Center"));
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("Kerala 676501"));
    expect(screen.getByText("Address Copied!")).toBeInTheDocument();
  });

  it("goes back to 'Copy Address' after a couple of seconds", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
    render(<VenueSection />);

    await user.click(screen.getByRole("button", { name: /Copy Address/i }));
    expect(screen.getByText("Address Copied!")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(2600);
    });
    expect(screen.getByRole("button", { name: /Copy Address/i })).toBeInTheDocument();
    expect(screen.queryByText("Address Copied!")).not.toBeInTheDocument();
  });

  it("has a single venue card in the section (the transit card is gone)", () => {
    const { container } = render(<VenueSection />);
    // the only other .glass-card is the "Open in Google Maps" link button
    expect(container.querySelectorAll("div.glass-card")).toHaveLength(1);
  });
});
