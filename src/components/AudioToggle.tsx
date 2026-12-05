"use client";

import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX, Sparkles } from "lucide-react";

export default function AudioToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio("/audio/wild-dreams.mpeg");
    audio.loop = true;
    audio.volume = 0.5;
    audio.preload = "auto";
    audioRef.current = audio;

    // Browsers only allow audio after a real user gesture. Scroll/wheel/touchmove
    // often don't count, so we also listen for gestures that do (touchend, pointerdown,
    // keydown) and keep listening until playback actually starts.
    const events: (keyof WindowEventMap)[] = [
      "scroll",
      "wheel",
      "touchmove",
      "touchend",
      "pointerdown",
      "keydown",
    ];
    let started = false;
    let trying = false;

    const removeListeners = () =>
      events.forEach((e) => window.removeEventListener(e, startOnInteraction));

    function startOnInteraction() {
      if (started || trying) return;
      trying = true;

      audio
        .play()
        .then(() => {
          started = true;
          setIsPlaying(true);
          removeListeners();
        })
        .catch(() => {
          // Blocked by autoplay policy: stay listening for the next gesture.
        })
        .finally(() => {
          trying = false;
        });
    }

    events.forEach((e) =>
      window.addEventListener(e, startOnInteraction, { passive: true }),
    );

    return () => {
      removeListeners();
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
    <div className="fixed top-5 right-5 z-50">
      <button
        onClick={toggleAudio}
        type="button"
        aria-label={isPlaying ? "Mute Background Music" : "Play Wedding Chimes"}
        className="group relative flex items-center gap-2.5 px-3.5 py-2 rounded-full glass-card hover:bg-[#FAF7F2] text-[#132E22] shadow-lg shadow-[#132E22]/5 transition-all duration-300 hover:scale-105 active:scale-95 border border-[#C5A059]/40"
      >
        <span className="relative flex h-5 w-5 items-center justify-center">
          {isPlaying ? (
            <>
              <Volume2 className="w-4 h-4 text-[#C5A059] animate-pulse" />
              <span className="absolute -top-1 -right-1 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C5A059] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#AA8440]"></span>
              </span>
            </>
          ) : (
            <VolumeX className="w-4 h-4 text-[#85642B]/70 group-hover:text-[#AA8440]" />
          )}
        </span>

        <span className="text-xs font-medium tracking-wider uppercase text-[#132E22]/90 flex items-center gap-1 font-sans">
          {isPlaying ? (
            <span className="flex items-center gap-1">
              Melody
              <span className="inline-flex items-end gap-0.5 h-3">
                <span className="w-0.5 h-2 bg-[#C5A059] animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-0.5 h-3 bg-[#AA8440] animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-0.5 h-1.5 bg-[#C5A059] animate-bounce"></span>
              </span>
            </span>
          ) : (
            <span className="flex items-center gap-1 text-[#85642B]">
              <Sparkles className="w-3 h-3 text-[#C5A059]" />
              Music
            </span>
          )}
        </span>
      </button>
    </div>
  );
}
