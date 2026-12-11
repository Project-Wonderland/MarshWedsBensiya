import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HostsSection from "./HostsSection";

describe("HostsSection", () => {
  it("is the target of the hero's scroll cue", () => {
    const { container } = render(<HostsSection />);
    expect(container.querySelector("section#hosts-section")).toBeInTheDocument();
  });

  it("has the 'Love & Gratitude' heading", () => {
    render(<HostsSection />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Love & Gratitude" }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/their families/i)).not.toBeInTheDocument();
  });

  it("does not repeat the Jehovah line from the opening screen", () => {
    render(<HostsSection />);
    expect(screen.queryByText(/With Jehovah/)).not.toBeInTheDocument();
  });

  it("introduces the groom's parents", () => {
    render(<HostsSection />);
    expect(screen.getByText("Groom's Parents")).toBeInTheDocument();
    const card = screen.getByText("Groom's Parents").parentElement as HTMLElement;
    expect(card).toHaveTextContent("Vijaya Kumar");
    expect(card).toHaveTextContent("Nirmala");
    expect(card).toHaveTextContent(
      "Joyfully invite you to celebrate the wedding of their beloved son",
    );
    expect(card).toHaveTextContent("Arun Marshlin");
  });

  it("introduces the bride's parents", () => {
    render(<HostsSection />);
    expect(screen.getByText("Bride's Parents")).toBeInTheDocument();
    const card = screen.getByText("Bride's Parents").parentElement as HTMLElement;
    expect(card).toHaveTextContent("Vincent Paulraj");
    expect(card).toHaveTextContent("Prakasi");
    expect(card).toHaveTextContent(
      "Cordially invite you to celebrate the wedding of their beloved daughter",
    );
    expect(card).toHaveTextContent("Gnana Bensiya");
  });
});
