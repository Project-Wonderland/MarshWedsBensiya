import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HostsSection from "./HostsSection";

describe("HostsSection", () => {
  it("is the target of the hero's scroll cue", () => {
    const { container } = render(<HostsSection />);
    expect(container.querySelector("section#hosts-section")).toBeInTheDocument();
  });

  it("has the heading and the families message with 'Our' capitalised", () => {
    render(<HostsSection />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Together in Love & Gratitude" }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Together with Our families/)).toBeInTheDocument();
    expect(screen.queryByText(/their families/i)).not.toBeInTheDocument();
  });

  it("spells Jehovah correctly", () => {
    render(<HostsSection />);
    expect(screen.getByText(/presence of Jehovah and loved ones/)).toBeInTheDocument();
  });

  it("introduces the groom's parents", () => {
    render(<HostsSection />);
    expect(screen.getByText("Groom's Parents")).toBeInTheDocument();
    const card = screen.getByText("Groom's Parents").closest(".glass-card") as HTMLElement;
    expect(card).toHaveTextContent("Vijaya Kumar");
    expect(card).toHaveTextContent("Nirmala");
    expect(card).toHaveTextContent(
      "With heartfelt joy, invite you to celebrate the wedding of their beloved son",
    );
    expect(card).toHaveTextContent("Arun Marshlin");
  });

  it("introduces the bride's parents", () => {
    render(<HostsSection />);
    expect(screen.getByText("Bride's Parents")).toBeInTheDocument();
    const card = screen.getByText("Bride's Parents").closest(".glass-card") as HTMLElement;
    expect(card).toHaveTextContent("Vincent Paul Raj");
    expect(card).toHaveTextContent("Prakasi");
    expect(card).toHaveTextContent(
      "With warm blessings, cordially invite you to celebrate the wedding of their beloved daughter",
    );
    expect(card).toHaveTextContent("Gnana Bensiya");
  });
});
