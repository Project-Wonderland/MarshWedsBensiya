import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import VerseSection from "./VerseSection";

describe("VerseSection", () => {
  it("shows Ecclesiastes 4:12 with its reference", () => {
    render(<VerseSection />);
    expect(
      screen.getByText(/A threefold cord cannot quickly be torn apart/),
    ).toBeInTheDocument();
    expect(screen.getByText("Ecclesiastes 4:12")).toBeInTheDocument();
  });

  it("puts the reference under the quote", () => {
    render(<VerseSection />);
    const quote = screen.getByText(/A threefold cord/);
    const reference = screen.getByText("Ecclesiastes 4:12");
    expect(quote.compareDocumentPosition(reference) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("explains the verse with Jehovah at the centre of the couple's lives, under the reference", () => {
    render(<VerseSection />);
    const line = screen.getByText(
      "With Jehovah at the centre of our lives, we begin our journey together.",
    );
    const reference = screen.getByText("Ecclesiastes 4:12");
    expect(reference.compareDocumentPosition(line) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("is a labelled section", () => {
    const { container } = render(<VerseSection />);
    expect(container.querySelector("section#verse-section")).toHaveAttribute(
      "aria-label",
      "Our wedding verse",
    );
  });
});
