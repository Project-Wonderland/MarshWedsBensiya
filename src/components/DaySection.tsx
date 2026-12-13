"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { CornerFlourish, FloralDivider, SectionEyebrow } from "./Ornaments";

const EVENTS = [
  {
    time: "11:30 AM",
    title: "Wedding & Ring Exchange",
    note: "We kindly invite you to be seated by 11:15 AM as our ceremony begins.",
    place: "Illikkal Convention Center",
    extra: "Dress code · Elegant and Modest",
  },
  {
    time: "12:30 PM",
    title: "Photographs & Fellowship",
    note: "Warm greetings, cherished portraits, and joyful moments with both families.",
    place: "Illikkal Convention Center",
  },
  {
    time: "1:00 PM",
    title: "Wedding Feast",
    note: "A celebratory luncheon shared in love and gratitude with our dear guests.",
    place: "Illikkal Convention Center",
  },
];

function IvoryBlossom({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="blossomPetal" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="72%" stopColor="#FAF4E8" />
          <stop offset="100%" stopColor="#E4D3B3" />
        </radialGradient>
        <radialGradient id="blossomCore" cx="42%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#F5E1A4" />
          <stop offset="65%" stopColor="#C8A252" />
          <stop offset="100%" stopColor="#94702C" />
        </radialGradient>
      </defs>
      {Array.from({ length: 10 }).map((_, i) => (
        <ellipse
          key={i}
          cx="22"
          cy="10"
          rx="3.4"
          ry="8.5"
          fill="url(#blossomPetal)"
          stroke="#DCC9A8"
          strokeWidth="0.6"
          transform={`rotate(${i * 36} 22 22)`}
        />
      ))}
      <circle cx="22" cy="22" r="5.4" fill="url(#blossomCore)" />
      <circle cx="22" cy="22" r="2.2" fill="#FFF7DF" fillOpacity="0.6" />
    </svg>
  );
}

export default function DaySection() {
  const trackRef = useRef<HTMLDivElement>(null);

  // Line fills and blossom travels smoothly in both scroll directions.
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 65%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
  });
  const blossomTop = useTransform(progress, (v) => `${v * 100}%`);

  return (
    <section
      id="day-section"
      className="relative py-22 md:py-28 px-4 sm:px-6 max-w-4xl mx-auto"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-70px" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-13 md:mb-15"
      >
        <SectionEyebrow label="The Day" />

        <h2 className="text-3xl sm:text-4xl md:text-[3.15rem] font-serif font-normal text-[#132E22] tracking-[0.015em] leading-[1.15]">
          Our Day
        </h2>

        <FloralDivider className="my-4.5" />

        <p className="text-[15px] sm:text-base md:text-[1.12rem] text-[#453D34] max-w-lg mx-auto font-serif italic leading-[1.68] text-balance">
          Saturday, January 16, 2027 &mdash; an intimate glimpse into the
          moments we will cherish together.
        </p>
      </motion.div>

      {/* Archival Stationery Framed Schedule */}
      <div className="relative max-w-3xl mx-auto glass-card stationery-inset rounded-xl px-5 py-10 sm:px-10 sm:py-12 md:px-14 md:py-14">
        <CornerFlourish position="top-left" />
        <CornerFlourish position="bottom-right" />

        {/* Scroll-Driven Timeline */}
        <div ref={trackRef} className="relative py-4">
          {/* Subtle full-height gold rail */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[5.75rem] sm:left-[9rem] w-px bg-[#C5A059]/32"
          />

          {/* Scroll-progress gilded line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: progress }}
            className="absolute top-0 bottom-0 left-[5.75rem] sm:left-[9rem] w-[1.5px] origin-top bg-gradient-to-b from-[#9E7831] via-[#C5A059] to-[#E5CD8B]"
          />

          {/* Travelling ivory blossom */}
          <motion.div
            aria-hidden="true"
            style={{ top: blossomTop }}
            className="absolute left-[5.75rem] sm:left-[9rem] -translate-x-1/2 -translate-y-1/2 z-10"
          >
            <IvoryBlossom className="w-8 h-8 drop-shadow-sm" />
          </motion.div>

          <ol className="space-y-12 sm:space-y-14">
            {EVENTS.map((event, index) => (
              <motion.li
                key={event.title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-60px" }}
                transition={{
                  duration: 0.85,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative grid grid-cols-[5.75rem_1fr] sm:grid-cols-[9rem_1fr]"
              >
                <p className="pr-4 sm:pr-7 pt-1.5 text-right text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#856224] font-semibold font-sans tabular-nums">
                  {event.time}
                </p>

                {/* Engraved diamond node on the gold line */}
                <span
                  aria-hidden="true"
                  className="absolute left-[5.75rem] sm:left-[9rem] top-2.5 -translate-x-1/2 h-2.5 w-2.5 rotate-45 border border-[#9E7831] bg-[#FFFDF9]"
                />

                <div className="pl-5 sm:pl-9">
                  <h3 className="font-serif text-[1.3rem] sm:text-[1.72rem] font-medium tracking-[0.015em] text-[#132E22] leading-snug">
                    {event.title}
                  </h3>
                  <p className="mt-1.5 font-serif italic text-[15px] sm:text-[1.06rem] text-[#453D34] leading-[1.65]">
                    {event.note}
                  </p>
                  <p className="mt-2.5 text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#856224] font-semibold font-sans">
                    {event.place}
                  </p>
                  {event.extra && (
                    <p className="mt-1 text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#5C4E3C] font-medium font-sans">
                      {event.extra}
                    </p>
                  )}
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
