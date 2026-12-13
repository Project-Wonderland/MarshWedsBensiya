"use client";

import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { INVITATION_OPEN_EVENT } from "@/lib/envelope";

export default function AudioToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio("/audio/wild-dreams.mpeg");
    audio.loop = true;
    audio.volume = 0.5;
    audio.preload = "auto";
    audioRef.current = audio;

    // Music starts when the visitor clicks the wax seal. The envelope dispatches this event
    // synchronously inside that click, so browsers allow playback. Not on scroll.
    let started = false;
    let trying = false;

    const startMusic = () => {
      if (started || trying) return;
      trying = true;

      audio
        .play()
        .then(() => {
          started = true;
          setIsPlaying(true);
        })
        .catch(() => {
          // Blocked by the browser: the visitor can still use the music button.
        })
        .finally(() => {
          trying = false;
        });
    };

    window.addEventListener(INVITATION_OPEN_EVENT, startMusic);

    return () => {
      window.removeEventListener(INVITATION_OPEN_EVENT, startMusic);
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, []);

  const toggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50">
      <button
        onClick={toggleAudio}
        type="button"
        aria-label={isPlaying ? "Mute Background Music" : "Play Wedding Chimes"}
        className="btn-ivory-luxury group relative flex items-center gap-2.5 min-h-10 px-4 py-2 rounded-full text-[#132E22] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059]"
      >
        <span className="flex h-4 w-4 items-center justify-center" aria-hidden="true">
          {isPlaying ? (
            <Volume2 className="w-4 h-4 text-[#9E7831]" strokeWidth={1.75} />
          ) : (
            <VolumeX
              className="w-4 h-4 text-[#856224] group-hover:text-[#132E22] transition-colors"
              strokeWidth={1.75}
            />
          )}
        </span>

        <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#132E22] flex items-center gap-2 font-sans whitespace-nowrap">
          {isPlaying ? (
            <>
              <span>Melody</span>
              <span
                aria-hidden="true"
                className="inline-flex items-end gap-[2px] h-3"
              >
                <span className="w-[1.5px] h-2 bg-[#C5A059] audio-bar [animation-delay:-0.4s]" />
                <span className="w-[1.5px] h-3 bg-[#9E7831] audio-bar [animation-delay:-0.2s]" />
                <span className="w-[1.5px] h-2 bg-[#C5A059] audio-bar" />
              </span>
            </>
          ) : (
            <span className="text-[#856224] group-hover:text-[#132E22] transition-colors">
              Music
            </span>
          )}
        </span>
      </button>
    </div>
  );
}
