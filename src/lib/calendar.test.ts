import { describe, expect, it } from "vitest";
import { generateGoogleCalendarUrl } from "./calendar";

describe("generateGoogleCalendarUrl", () => {
  const url = new URL(generateGoogleCalendarUrl());
  const params = url.searchParams;

  it("points at the Google Calendar event template", () => {
    expect(url.origin + url.pathname).toBe("https://calendar.google.com/calendar/render");
    expect(params.get("action")).toBe("TEMPLATE");
  });

  it("names the event after the couple", () => {
    expect(params.get("text")).toBe("Wedding: Gnana Bensiya & Arun Marshlin");
  });

  it("uses the wedding venue as the location", () => {
    const location = params.get("location") ?? "";
    expect(location).toContain("Illikkal Convention Center");
    expect(location).toContain("Kerala");
  });

  it("schedules the event on 16 January 2027", () => {
    const [start, end] = (params.get("dates") ?? "").split("/");
    expect(start).toMatch(/^20270116T\d{6}Z$/);
    expect(end).toMatch(/^20270116T\d{6}Z$/);
    expect(end > start).toBe(true);
  });

  it("includes an invitation message in the details", () => {
    const details = params.get("details") ?? "";
    expect(details).toContain("Gnana Bensiya & Arun Marshlin");
    expect(details).toContain("celebrate their wedding");
  });

  it("properly encodes special characters (ampersands do not split the query)", () => {
    expect(params.get("text")).toContain("&");
    expect(Array.from(params.keys())).toEqual(["action", "text", "details", "location", "dates"]);
  });
});
