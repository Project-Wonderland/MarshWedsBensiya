"use client";

import { useSyncExternalStore } from "react";
import Countdown, { CountdownRenderProps } from "react-countdown";
import { motion } from "framer-motion";
import { CalendarPlus, Sparkles } from "lucide-react";
import { triggerConfetti, triggerGoldenShower } from "@/lib/confetti";
import { generateGoogleCalendarUrl } from "@/lib/calendar";
import { FloralDivider, SectionEyebrow } from "./Ornaments";

const emptySubscribe = () => () => {};

function CountdownUnit({ value, label }: { value: number; label: string }) {
  const formattedValue = String(value).padStart(2, "0");

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full max-w-[5.25rem] sm:max-w-[7rem] md:max-w-[7.75rem] aspect-[5/6] rounded-xl glass-card-dark flex items-center justify-center overflow-hidden group">
        {/* Fine top champagne-gold sheen */}
        <div
          aria-hidden="true"
          className="absolute top-0 inset-x-4 h-[1px] bg-gradient-to-r from-transparent via-[#F4E2B0]/85 to-transparent"
        />
        {/* Subtle inset gilded hairline */}
        <div
          aria-hidden="true"
          className="absolute inset-[6px] rounded-[8px] border border-[#E5CD8B]/24 pointer-events-none"
        />
        {/* Delicate horizontal flip-card crease */}
        <div
          aria-hidden="true"
          className="absolute inset-x-3 top-1/2 h-[1px] bg-[#E5CD8B]/14 pointer-events-none"
        />
        {/* Tiny gilded corner ticks */}
        <span
          aria-hidden="true"
          className="absolute top-2.5 left-2.5 w-2 h-2 border-t border-l border-[#E5CD8B]/60"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-2.5 right-2.5 w-2 h-2 border-b border-r border-[#E5CD8B]/60"
        />

        {/* Lining + tabular Champagne-Gold Numeral Value (all digits share one height) */}
        <span className="font-serif lining-nums tabular-nums text-3xl sm:text-5xl md:text-[3.65rem] font-normal text-[#F4E2B0] tracking-tight leading-none drop-shadow-[0_2px_6px_rgba(0,0,0,0.28)]">
          {formattedValue}
        </span>
      </div>

      <span className="mt-3.5 text-[10px] sm:text-xs uppercase tracking-[0.28em] text-[#856224] font-semibold font-sans">
        {label}
      </span>
    </div>
  );
}

export default function CountdownSection() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  // Target: Midnight January 16, 2027
  const weddingDate = new Date("2027-01-16T00:00:00");

  const renderer = ({
    days,
    hours,
    minutes,
    seconds,
    completed,
  }: CountdownRenderProps) => {
    if (completed) {
      return (
        <div className="py-10 px-6 glass-card stationery-inset rounded-xl max-w-xl mx-auto text-center">
          <p className="font-serif text-3xl sm:text-4xl text-[#132E22] mb-2">
            Today is the Joyous Day!
          </p>
          <p className="text-sm sm:text-base text-[#4A4137] font-serif italic">
            Celebrating the sacred marriage of Gnana Bensiya &amp; Arun Marshlin
          </p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-4 gap-3 sm:gap-5 md:gap-7 justify-center max-w-2xl mx-auto">
        <CountdownUnit value={days} label="Days" />
        <CountdownUnit value={hours} label="Hours" />
        <CountdownUnit value={minutes} label="Minutes" />
        <CountdownUnit value={seconds} label="Seconds" />
      </div>
    );
  };

  const handleCelebrate = () => {
    triggerConfetti();
    triggerGoldenShower();
  };

  return (
    <section className="relative w-full py-22 md:py-28 px-4 sm:px-6 text-center bg-gradient-to-b from-[#F4EDE0]/60 via-[#EFE6D5]/78 to-[#F4EDE0]/60 border-y border-[#C5A059]/28">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-70px" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl mx-auto"
      >
        <SectionEyebrow label="Counting Down The Moments" />

        <h2 className="text-3xl sm:text-4xl md:text-[3.15rem] font-serif font-normal text-[#132E22] tracking-[0.015em] leading-[1.15] text-balance">
          Until We Say{" "}
          <span className="italic gold-gradient-text pr-1">&ldquo;I Do&rdquo;</span>
        </h2>

        <FloralDivider className="my-4.5" />

        <p className="text-[15px] sm:text-base md:text-[1.12rem] text-[#453D34] max-w-xl mx-auto font-serif italic mb-11 md:mb-13 leading-[1.68] text-balance">
          Each passing moment draws us nearer to the day our two lives become
          one. Your presence will make this celebration truly
          unforgettable.
        </p>

        {/* Live Countdown Grid */}
        <div className="my-6">
          {mounted ? (
            <Countdown date={weddingDate} renderer={renderer} />
          ) : (
            <div className="grid grid-cols-4 gap-3 sm:gap-5 md:gap-7 justify-center max-w-2xl mx-auto">
              <CountdownUnit value={0} label="Days" />
              <CountdownUnit value={0} label="Hours" />
              <CountdownUnit value={0} label="Minutes" />
              <CountdownUnit value={0} label="Seconds" />
            </div>
          )}
        </div>

        {/* Interactive Action Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 mt-12">
          <button
            onClick={handleCelebrate}
            type="button"
            className="btn-emerald-luxury group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-sans font-semibold text-xs sm:text-[13px] uppercase tracking-[0.18em] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059]"
          >
            <Sparkles
              className="w-4 h-4 text-[#EFE0AE] group-hover:rotate-12 transition-transform duration-300"
              strokeWidth={1.7}
              aria-hidden="true"
            />
            <span>Send Confetti Shower</span>
          </button>

          <a
            href={generateGoogleCalendarUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ivory-luxury inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-sans font-semibold text-xs sm:text-[13px] uppercase tracking-[0.18em] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059]"
          >
            <CalendarPlus
              className="w-4 h-4 text-[#9E7831]"
              strokeWidth={1.7}
              aria-hidden="true"
            />
            <span>Google Calendar</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
