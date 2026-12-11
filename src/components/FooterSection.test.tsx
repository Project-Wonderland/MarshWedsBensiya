import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import FooterSection from "./FooterSection";

describe("FooterSection", () => {
  it("names the couple", () => {
    render(<FooterSection />);
    expect(
      screen.getByRole("heading", { level: 3, name: "Arun Marshlin & Gnana Bensiya" }),
    ).toBeInTheDocument();
  });

  it("stacks the names on mobile: name, centred '&', name", () => {
    render(<FooterSection />);
    const heading = screen.getByRole("heading", { level: 3 });
    const parts = Array.from(heading.children);

    expect(parts.map((p) => p.textContent?.trim())).toEqual(["Arun Marshlin", "&", "Gnana Bensiya"]);
    // each part is its own line on mobile (block), and the '&' is centred
    for (const part of parts) expect(part).toHaveClass("block");
    expect(screen.getByTestId("footer-ampersand")).toHaveClass("text-center");
  });

  it("puts the names back on one line from the sm breakpoint (640px) up", () => {
    render(<FooterSection />);
    for (const part of Array.from(screen.getByRole("heading", { level: 3 }).children)) {
      expect(part).toHaveClass("sm:inline");
    }
  });

  it("uses the gold script '&' on mobile only", () => {
    render(<FooterSection />);
    const amp = screen.getByTestId("footer-ampersand");
    // base (mobile) styles
    expect(amp).toHaveClass("block", "text-center", "font-script", "italic", "text-[#C5A059]");
    // every mobile-only style is reset at sm+, so larger screens look exactly as before
    expect(amp).toHaveClass("sm:inline", "sm:font-serif", "sm:not-italic", "sm:text-[#132E22]");
  });

  it("keeps the large-screen heading unchanged: one serif line, same sizes as before", () => {
    render(<FooterSection />);
    const heading = screen.getByRole("heading", { level: 3 });
    expect(heading).toHaveClass("font-serif", "text-3xl", "sm:text-4xl", "md:text-5xl", "tracking-wide");
    expect(heading).toHaveAccessibleName("Arun Marshlin & Gnana Bensiya");

    // no mobile-only spacing leaks into larger screens
    const amp = screen.getByTestId("footer-ampersand");
    expect(amp).toHaveClass("sm:my-0");
    expect(amp.className).not.toMatch(/(^|\s)(sm|md|lg):mx-/);
    expect(amp).toHaveClass("sm:text-4xl", "md:text-5xl"); // same size steps as the heading
  });

  it("applies the stacked layout to mobile only: every 'block' part is released at sm", () => {
    render(<FooterSection />);
    for (const part of Array.from(screen.getByRole("heading", { level: 3 }).children)) {
      expect(part).toHaveClass("block", "sm:inline");
    }
  });

  it("includes the scripture verse", () => {
    render(<FooterSection />);
    expect(screen.getByText(/Clothe yourselves with love/)).toBeInTheDocument();
    expect(screen.getByText(/Colossians 3:14/)).toBeInTheDocument();
  });

  it("keeps the reference on its own line, apart from the quote", () => {
    render(<FooterSection />);
    const quote = screen.getByText(/Clothe yourselves with love/);
    const reference = screen.getByText("Colossians 3:14");
    expect(reference).not.toBe(quote);
    expect(quote).not.toHaveTextContent("Colossians");
    expect(quote).toHaveClass("sm:whitespace-nowrap"); // the quote itself never breaks on wider screens
    expect(quote.compareDocumentPosition(reference) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("shows the date and venue as a Google Maps link", () => {
    render(<FooterSection />);
    const link = screen.getByRole("link", { name: /January 16, 2027/ });
    expect(link).toHaveTextContent("Illikkal Convention Center, Kerala");
    expect(link).toHaveAttribute("href", "https://maps.app.goo.gl/egGVsMvbf6EXfVQk6?g_st=ac");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
  });

  it("shows the hashtag", () => {
    render(<FooterSection />);
    expect(screen.getByText("#MarshlinWedsBensiya")).toBeInTheDocument();
  });

  it("'Back to top' scrolls smoothly to the top", async () => {
    render(<FooterSection />);
    await userEvent.click(screen.getByRole("button", { name: "Back to top" }));
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
  });

  it("uses readable, invitation-appropriate font sizes for the footer text", () => {
    render(<FooterSection />);
    const tooSmall = /text-\[(?:[0-9]|1[01])px\]/; // anything under 12px
    // (the tiny caption inside the decorative monogram badge is deliberately excluded)
    const readable = [
      screen.getByRole("heading", { level: 3 }),
      screen.getByText(/Clothe yourselves with love/),
      screen.getByRole("link", { name: /January 16, 2027/ }),
      screen.getByText("#MarshlinWedsBensiya").parentElement as HTMLElement,
      screen.getByText("Made with").parentElement as HTMLElement,
    ];
    for (const el of readable) expect(el.getAttribute("class") ?? "").not.toMatch(tooSmall);

    // headline and verse are large and in the invitation's serif face
    expect(screen.getByRole("heading", { level: 3 })).toHaveClass("font-serif", "text-3xl");
    expect(screen.getByText(/Clothe yourselves with love/)).toHaveClass("font-serif", "text-lg");
  });

  it("is a footer landmark", () => {
    render(<FooterSection />);
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });
});
