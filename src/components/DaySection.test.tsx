import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import DaySection from "./DaySection";

describe("DaySection ('Our Day' timeline)", () => {
  it("has the Our Day heading and the badge", () => {
    render(<DaySection />);
    expect(screen.getByRole("heading", { level: 2, name: "Our Day" })).toBeInTheDocument();
    expect(screen.getByText("The Day")).toBeInTheDocument();
  });

  it("states the wedding date", () => {
    render(<DaySection />);
    expect(screen.getByText(/Saturday, January 16, 2027/)).toBeInTheDocument();
  });

  it("lists the three events in order", () => {
    render(<DaySection />);
    const items = within(screen.getByRole("list")).getAllByRole("listitem");
    const titles = items.map((li) => within(li).getByRole("heading", { level: 3 }).textContent);
    expect(titles).toEqual([
      "Wedding & Ring Exchange",
      "Photographs & Fellowship",
      "Wedding Feast",
    ]);
  });

  it("uses the updated event names, not the old ones", () => {
    render(<DaySection />);
    expect(screen.getByText("Wedding & Ring Exchange")).toBeInTheDocument();
    expect(screen.getByText("Photographs & Fellowship")).toBeInTheDocument();
    expect(screen.queryByText("Wedding Ceremony")).not.toBeInTheDocument();
    expect(screen.queryByText("Wedding Ring Exchange")).not.toBeInTheDocument();
    expect(screen.queryByText("Blessings & Photographs")).not.toBeInTheDocument();
  });

  it("shows a time, a note and the venue for each event", () => {
    render(<DaySection />);
    const items = screen.getAllByRole("listitem");
    for (const li of items) {
      expect(li.textContent).toMatch(/\d{1,2}:\d{2} (AM|PM)/);
      expect(li.textContent).toContain("Illikkal Convention Center");
    }
  });

  it("starts the first event at the wedding time, 11:30 AM", () => {
    render(<DaySection />);
    const first = screen.getAllByRole("listitem")[0];
    expect(within(first).getByText("11:30 AM")).toBeInTheDocument();
  });

  it("shows the dress code on the ring exchange", () => {
    render(<DaySection />);
    const first = screen.getAllByRole("listitem")[0];
    expect(within(first).getByText("Dress code · Elegant and Modest")).toBeInTheDocument();
    expect(screen.queryByText(/Traditional/)).not.toBeInTheDocument();
  });

  it("matches the invitation fonts: serif headings, sans small labels", () => {
    render(<DaySection />);
    expect(screen.getByRole("heading", { name: "Our Day" })).toHaveClass("font-serif");
    const eventTitle = screen.getByRole("heading", { name: "Wedding Feast" });
    expect(eventTitle).toHaveClass("font-serif");
    expect(screen.getByText("11:30 AM")).toHaveClass("font-sans");
  });

  it("decorates the timeline line with a daisy and bud (hidden from screen readers)", () => {
    const { container } = render(<DaySection />);
    const decorative = container.querySelectorAll('svg[aria-hidden="true"]');
    expect(decorative.length).toBeGreaterThanOrEqual(2);
  });
});
