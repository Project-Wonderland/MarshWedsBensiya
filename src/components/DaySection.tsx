"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Heart } from "lucide-react";
import { FloralDivider } from "./Ornaments";

// TODO: confirm these times and details with the couple before sharing the invite.
const EVENTS = [
  {
    time: "11:30 AM",
    title: "Wedding & Ring Exchange",
    note: "Please be seated by 11:15 AM",
    place: "Illikkal Convention Center",
    extra: "Dress code · Elegant and Modest",
  },
  {
    time: "12:30 PM",
    title: "Photographs & Fellowship",
    note: "Meet the couple and both families",
    place: "Illikkal Convention Center",
  },
  {
    time: "1:00 PM",
    title: "Wedding Feast",
    note: "Lunch with our loved ones",
    place: "Illikkal Convention Center",
  },
];

function Daisy({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      {Array.from({ length: 10 }).map((_, i) => (
        <ellipse
          key={i}
          cx="20"
          cy="9"
          rx="3.2"
          ry="8"
          fill="#FFFFFF"
          stroke="#E7DFD0"
          strokeWidth="0.6"
          transform={`rotate(${i * 36} 20 20)`}
        />
      ))}
      <circle cx="20" cy="20" r="5" fill="#F2B705" />
      <circle cx="20" cy="20" r="2" fill="#D98E04" />
    </svg>
  );
}

function BudSprig({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 100" className={className} aria-hidden="true">
      {/* Eucalyptus leaf */}
      <ellipse
        cx="30"
        cy="62"
        rx="24"
        ry="29"
        fill="#8FB1A0"
        stroke="#6E927F"
        strokeWidth="1"
        transform="rotate(-18 30 62)"
      />
      <path
        d="M36 90 C42 70 46 52 50 30"
        stroke="#7DA08D"
        strokeWidth="1.4"
        fill="none"
      />
      {/* Bud */}
      <path
        d="M52 6 C62 8 66 20 58 32 C50 34 44 24 46 14 C47 9 49 7 52 6Z"
        fill="#FBF7EF"
        stroke="#E7DFD0"
        strokeWidth="1"
      />
      <path d="M50 30 C52 36 52 42 50 48" stroke="#7DA08D" strokeWidth="2" fill="none" />
    </svg>
  );
}

export default function DaySection() {
  const trackRef = useRef<HTMLDivElement>(null);

  // Line fills (and the daisy travels) as the guest scrolls — both directions.
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 65%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
  });
  const daisyTop = useTransform(progress, (v) => `${v * 100}%`);

  return (
    <section id="day-section" className="relative py-20 px-4 max-w-2xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-70px" }}
        transition={{ duration: 0.9 }}
        className="text-center mb-14"
      >
        <div className="inline-flex items-center justify-center gap-2 px-3 py-1 rounded-full bg-[#132E22]/5 text-[#132E22] text-xs uppercase tracking-[0.2em] font-medium font-sans mb-3 border border-[#C5A059]/30">
          <Heart className="w-3.5 h-3.5 text-[#AA8440]" />
          <span>The Day</span>
        </div>

        <h2 className="text-3xl md:text-5xl font-serif text-[#132E22] tracking-tight">
          Our Day
        </h2>

        <FloralDivider className="my-3" />

        <p className="text-sm md:text-base text-[#524B42] max-w-md mx-auto font-sans leading-relaxed">
          Saturday, January 16, 2027 &mdash; here is how we will spend it
          together.
        </p>
      </motion.div>

      {/* Timeline */}
      <div ref={trackRef} className="relative pt-24 pb-16">
        {/* Faint full-height rail */}
        <div className="absolute top-0 bottom-0 left-[6.25rem] sm:left-[9rem] w-px bg-[#C5A059]/25" />

        {/* Gold progress line */}
        <motion.div
          style={{ scaleY: progress }}
          className="absolute top-0 bottom-0 left-[6.25rem] sm:left-[9rem] w-px origin-top bg-gradient-to-b from-[#AA8440] to-[#C5A059]"
        />

        {/* Floral accent at the top of the line */}
        <BudSprig className="absolute -top-3 left-[6.25rem] sm:left-[9rem] -translate-x-[62%] w-16 sm:w-20 h-auto pointer-events-none" />

        {/* Travelling daisy */}
        <motion.div
          style={{ top: daisyTop }}
          className="absolute left-[6.25rem] sm:left-[9rem] -translate-x-1/2 -translate-y-1/2 z-10"
        >
          <Daisy className="w-7 h-7 drop-shadow-md" />
        </motion.div>

        <ol className="space-y-12">
          {EVENTS.map((event, index) => (
            <motion.li
              key={event.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-60px" }}
              transition={{ duration: 0.8, delay: index * 0.08 }}
              className="relative grid grid-cols-[6.25rem_1fr] sm:grid-cols-[9rem_1fr]"
            >
              <p className="pr-5 pt-1 text-right text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#AA8440] font-sans">
                {event.time}
              </p>

              {/* Diamond marker on the line */}
              <span className="absolute left-[6.25rem] sm:left-[9rem] top-2 -translate-x-1/2 h-2 w-2 rotate-45 bg-[#AA8440]" />

              <div className="pl-6">
                <h3 className="font-serif text-xl sm:text-2xl uppercase tracking-wide text-[#132E22] leading-tight">
                  {event.title}
                </h3>
                <p className="mt-1.5 font-serif italic text-sm sm:text-base text-[#524B42]">
                  {event.note}
                </p>
                <p className="mt-2 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#7A571E] font-sans">
                  {event.place}
                </p>
                {event.extra && (
                  <p className="mt-1 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#7A571E]/80 font-sans">
                    {event.extra}
                  </p>
                )}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
