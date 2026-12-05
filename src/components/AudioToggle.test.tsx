import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { INVITATION_OPEN_EVENT } from "@/lib/envelope";
import AudioToggle from "./AudioToggle";

const playMock = vi.fn<() => Promise<void>>();
const pauseMock = vi.fn();
let lastAudio: { src: string; loop: boolean; volume: number } | null = null;

class FakeAudio {
  src: string;
  loop = false;
  volume = 1;
  preload = "";
  play = playMock;
  pause = pauseMock;
  constructor(src: string) {
    this.src = src;
    // eslint-disable-next-line @typescript-eslint/no-this-alias
    lastAudio = this;
  }
}

const openInvitation = async () => {
  await act(async () => {
    window.dispatchEvent(new Event(INVITATION_OPEN_EVENT));
  });
};

describe("AudioToggle", () => {
  beforeEach(() => {
    playMock.mockReset().mockResolvedValue(undefined);
    pauseMock.mockReset();
    lastAudio = null;
    vi.stubGlobal("Audio", FakeAudio);
  });

  it("loads the looping wedding melody at a gentle volume", () => {
    render(<AudioToggle />);
    expect(lastAudio?.src).toBe("/audio/wild-dreams.mpeg");
    expect(lastAudio?.loop).toBe(true);
    expect(lastAudio?.volume).toBe(0.5);
  });

  it("starts silent: the button offers to play", () => {
    render(<AudioToggle />);
    expect(screen.getByRole("button", { name: "Play Wedding Chimes" })).toBeInTheDocument();
    expect(playMock).not.toHaveBeenCalled();
  });

  it("starts the music when the seal is clicked (the invitation-open event)", async () => {
    render(<AudioToggle />);
    await openInvitation();

    expect(playMock).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Mute Background Music" })).toBeInTheDocument();
    expect(screen.getByText("Melody")).toBeInTheDocument();
  });

  it("does NOT start on scroll, wheel, touch, click or key presses", async () => {
    render(<AudioToggle />);

    for (const type of ["scroll", "wheel", "touchmove", "touchend", "pointerdown", "keydown"]) {
      window.dispatchEvent(new Event(type));
    }
    await userEvent.keyboard("{Enter}");

    expect(playMock).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Play Wedding Chimes" })).toBeInTheDocument();
  });

  it("only starts once even if the event fires repeatedly", async () => {
    render(<AudioToggle />);
    await openInvitation();
    await openInvitation();
    expect(playMock).toHaveBeenCalledTimes(1);
  });

  it("lets visitors mute with the button, and resume again", async () => {
    render(<AudioToggle />);
    await openInvitation();

    await userEvent.click(screen.getByRole("button", { name: "Mute Background Music" }));
    expect(pauseMock).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Play Wedding Chimes" })).toBeInTheDocument();

    playMock.mockClear();
    await userEvent.click(screen.getByRole("button", { name: "Play Wedding Chimes" }));
    expect(playMock).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Mute Background Music" })).toBeInTheDocument();
  });

  it("stays on the play button if the browser blocks playback", async () => {
    playMock.mockRejectedValue(new Error("NotAllowedError"));
    render(<AudioToggle />);
    await openInvitation();

    expect(screen.getByRole("button", { name: "Play Wedding Chimes" })).toBeInTheDocument();
  });

  it("can try again via the button after a blocked start", async () => {
    playMock.mockRejectedValueOnce(new Error("NotAllowedError"));
    render(<AudioToggle />);
    await openInvitation();

    await userEvent.click(screen.getByRole("button", { name: "Play Wedding Chimes" }));
    expect(screen.getByRole("button", { name: "Mute Background Music" })).toBeInTheDocument();
  });

  it("stops listening and silences the audio when removed", async () => {
    const { unmount } = render(<AudioToggle />);
    unmount();

    expect(pauseMock).toHaveBeenCalled();
    await openInvitation();
    expect(playMock).not.toHaveBeenCalled();
  });
});
