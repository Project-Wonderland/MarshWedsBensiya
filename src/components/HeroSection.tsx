"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowDown } from "lucide-react";
import {
  FloralDivider,
  MonogramBadge,
} from "./Ornaments";
import VerseSection from "./VerseSection";
import { triggerConfetti } from "@/lib/confetti";
import { generateGoogleCalendarUrl } from "@/lib/calendar";
import { SHOW_FLORAL_ART } from "@/lib/features";

// Scrolled further than this and the visitor has clearly got the message.
const HIDE_CUE_AFTER_PX = 80;

export default function HeroSection() {
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const update = () => setAtTop(window.scrollY <= HIDE_CUE_AFTER_PX);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const handleSaveTheDate = () => {
    triggerConfetti();
    const calendarUrl = generateGoogleCalendarUrl();
    window.open(calendarUrl, "_blank", "noopener,noreferrer");
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // min-h uses svh (not dvh): dvh changes every time a phone's address bar shows/hides,
  // which re-flows the whole page mid-scroll.
  return (
    <section className="relative min-h-[100svh] flex flex-col items-center justify-between px-4 sm:px-6 pt-5 pb-28 md:pt-7 [@media(max-height:780px)]:pt-3 [@media(max-height:780px)]:pb-24 overflow-hidden text-center">
      {/* Subtle archival champagne aura & silk vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none -z-10 bg-radial from-[#FFFDF9] via-[#FAF7F0] to-[#EFE6D6]/90"
      />
      <div
        aria-hidden="true"
        className="absolute -top-36 -left-36 w-96 h-96 rounded-full bg-[#E5CD8B]/18 blur-3xl pointer-events-none -z-10"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-36 -right-36 w-[26rem] h-[26rem] rounded-full bg-[#132E22]/8 blur-3xl pointer-events-none -z-10"
      />

      {/* Bespoke Luxury Double Champagne-Gold Architectural Stationery Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 sm:inset-5 md:inset-6 lg:inset-8 border border-[#C5A059]/55 rounded-[2px] shadow-[inset_0_0_40px_rgba(197,160,89,0.06)] z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[17px] sm:inset-[26px] md:inset-[31px] lg:inset-[40px] border border-[#C5A059]/28 rounded-[1px] z-0"
      />
      {/* Delicate gilded diamond midpoint ornaments along the vertical frame rails */}
      <div
        aria-hidden="true"
        className="hidden md:flex pointer-events-none absolute left-6 lg:left-8 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center justify-center z-0"
      >
        <span className="w-2 h-2 rotate-45 bg-[#FAF7F0] border border-[#C5A059]/70" />
      </div>
      <div
        aria-hidden="true"
        className="hidden md:flex pointer-events-none absolute right-6 lg:right-8 top-1/2 translate-x-1/2 -translate-y-1/2 items-center justify-center z-0"
      >
        <span className="w-2 h-2 rotate-45 bg-[#FAF7F0] border border-[#C5A059]/70" />
      </div>

      {SHOW_FLORAL_ART && (
      <>
      {/* Couture 4-Corner Cream, Emerald & Gold Magnolia Floral Frame Garlands */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/floral-frame-top.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        referrerPolicy="no-referrer"
        className="pointer-events-none select-none absolute top-1 left-1 sm:top-2 sm:left-2 md:top-3 md:left-3 lg:top-4 lg:left-4 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 lg:w-76 lg:h-76 xl:w-[21.5rem] xl:h-[21.5rem] object-contain drop-shadow-[0_4px_10px_rgba(19,46,34,0.08)] z-0"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/floral-frame-top.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        referrerPolicy="no-referrer"
        className="pointer-events-none select-none absolute top-1 right-1 sm:top-2 sm:right-2 md:top-3 md:right-3 lg:top-4 lg:right-4 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 lg:w-76 lg:h-76 xl:w-[21.5rem] xl:h-[21.5rem] object-contain -scale-x-100 drop-shadow-[0_4px_10px_rgba(19,46,34,0.08)] z-0"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/floral-frame-bottom.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        referrerPolicy="no-referrer"
        className="pointer-events-none select-none absolute bottom-1 left-1 sm:bottom-2 sm:left-2 md:bottom-3 md:left-3 lg:bottom-4 lg:left-4 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 lg:w-76 lg:h-76 xl:w-[21rem] xl:h-[21rem] object-contain drop-shadow-[0_4px_10px_rgba(19,46,34,0.08)] z-0"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/floral-frame-bottom.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        referrerPolicy="no-referrer"
        className="pointer-events-none select-none absolute bottom-1 right-1 sm:bottom-2 sm:right-2 md:bottom-3 md:right-3 lg:bottom-4 lg:right-4 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 lg:w-76 lg:h-76 xl:w-[21rem] xl:h-[21rem] object-contain -scale-x-100 drop-shadow-[0_4px_10px_rgba(19,46,34,0.08)] z-0"
      />
      </>
      )}

      {/* Top Botanical Monogram Crest */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: -14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="mt-1 md:mt-2 mb-2 md:mb-3 [@media(max-height:780px)]:mt-1 [@media(max-height:780px)]:mb-1.5 z-10"
      >
        <MonogramBadge />
      </motion.div>

      {/* Opening Scripture Verse: the first words guests read above the couple's names */}
      <VerseSection className="z-10 mb-3 md:mb-4 [@media(max-height:780px)]:mb-2" />

      {/* Centerpiece Matrimony Typography & Invitation Plaque */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-3xl mx-auto my-auto flex flex-col items-center z-10 w-full px-2"
      >
        {/* Couple Names — Primary Visual Highlight */}
        <div className="mt-0.5 mb-3 md:mb-3.5 flex flex-col items-center">
          {/* Groom's Name */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="text-[2.55rem] sm:text-5xl md:text-[4.1rem] lg:text-[4.65rem] font-serif font-normal text-[#132E22] tracking-[0.02em] leading-[1.02] text-balance drop-shadow-[0_1px_0_rgba(255,253,249,0.9)]"
          >
            Arun Marshlin
          </motion.h2>

          {/* Sweeping Champagne-Gold Calligraphic Connector */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="my-1 sm:my-1.5 flex items-center justify-center gap-4"
          >
            <span className="w-12 sm:w-24 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/60 to-[#B58D3E]/90" />
            <span className="font-script text-4xl sm:text-[2.65rem] md:text-[3.25rem] gold-gradient-text px-2.5 leading-none select-none">
              and
            </span>
            <span className="w-12 sm:w-24 h-[1px] bg-gradient-to-l from-transparent via-[#C5A059]/60 to-[#B58D3E]/90" />
          </motion.div>

          {/* Bride's Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
            className="text-[2.55rem] sm:text-5xl md:text-[4.1rem] lg:text-[4.65rem] font-serif font-normal text-[#132E22] tracking-[0.02em] leading-[1.02] text-balance drop-shadow-[0_1px_0_rgba(255,253,249,0.9)]"
          >
            Gnana Bensiya
          </motion.h1>
        </div>

        {/* Unboxed Families Eyebrow */}
        {/* <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex items-center gap-2.5 sm:gap-3.5 mt-1.5 mb-2"
        >
          <span aria-hidden="true" className="h-[1px] w-5 sm:w-12 shrink-0 bg-gradient-to-r from-transparent to-[#B89042]/85" />
          <p className="text-[10.5px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.32em] text-[#856224] font-semibold font-sans whitespace-nowrap">
            Together with our families
          </p>
          <span aria-hidden="true" className="h-[1px] w-5 sm:w-12 shrink-0 bg-gradient-to-l from-transparent to-[#B89042]/85" />
        </motion.div> */}

        {/* Graceful Wedding Invitation Line */}
        {/* <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.95 }}
          className="text-[15px] sm:text-base md:text-[1.1rem] text-[#453D34] max-w-xl font-serif italic leading-[1.6] mb-0.5 text-balance"
        >
          With immense joy and grateful hearts, we cordially invite you to
          celebrate the beginning of our beautiful journey together.
        </motion.p> */}

        <FloralDivider className="my-3 md:my-4" />

        {/* Archival Hairline Date & Venue Plaque (Zero-Pill Editorial Styling) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.05 }}
          className="w-full max-w-[44rem] bg-[#FFFDF9]/75 border-y border-[#C5A059]/50 shadow-[0_1px_0_rgba(255,255,255,0.85)_inset] py-3 sm:py-3.5 px-3 sm:px-6 my-0.5 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-5 text-xs sm:text-[13.5px] text-[#132E22]"
        >
          <div className="flex items-center justify-center gap-2.5 min-h-7">
            <Calendar
              className="w-4 h-4 text-[#9E7831] shrink-0"
              strokeWidth={1.7}
              aria-hidden="true"
            />
            {/* Date and time are each kept whole; time drops cleanly only if space runs out */}
            <span className="font-sans font-medium tracking-[0.04em] text-center text-[#132E22]">
              <span className="whitespace-nowrap">Saturday, January 16, 2027</span>{" "}
              <span aria-hidden="true" className="text-[#B89042] mx-1 font-semibold">
                &middot;
              </span>{" "}
              <span className="whitespace-nowrap text-[#856224] font-semibold">11:30 AM</span>
            </span>
          </div>

          <span
            aria-hidden="true"
            className="hidden sm:block w-[1px] h-5 bg-gradient-to-b from-transparent via-[#C5A059]/65 to-transparent"
          />

          <a
            href="https://maps.app.goo.gl/egGVsMvbf6EXfVQk6?g_st=ac"
            target="_blank"
            rel="noopener noreferrer"
            title="Open Illikkal Convention Center on Google Maps"
            className="group flex items-center justify-center gap-2.5 min-h-7 text-[#132E22] hover:text-[#856224] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059] rounded-sm"
          >
            <MapPin
              className="w-4 h-4 text-[#9E7831] group-hover:text-[#132E22] transition-colors shrink-0"
              strokeWidth={1.7}
              aria-hidden="true"
            />
            <span className="font-sans font-medium tracking-[0.04em] text-center underline decoration-[#C5A059]/60 underline-offset-4 group-hover:decoration-[#856224] transition-colors">
              Illikkal Convention Center, Kerala
            </span>
          </a>
        </motion.div>

        {/* Primary Action: Save the Date */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.2 }}
          className="flex flex-wrap items-center justify-center gap-3.5 mt-4.5 [@media(max-height:780px)]:mt-3"
        >
          <button
            onClick={handleSaveTheDate}
            type="button"
            className="btn-emerald-luxury inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full font-sans font-semibold text-xs sm:text-[13px] uppercase tracking-[0.22em] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059]"
          >
            <Calendar className="w-4 h-4 text-[#EFE0AE]" strokeWidth={1.7} aria-hidden="true" />
            <span>Save the Date</span>
          </button>
        </motion.div>
      </motion.div>

      {/* Floating Scroll Down Cue (pinned to bottom, fades seamlessly on scroll) */}
      <div
        aria-hidden="true"
        data-testid="scroll-cue-fade"
        className={`fixed inset-x-0 bottom-0 h-24 z-30 pointer-events-none bg-gradient-to-t from-[#FAF6EE] via-[#FAF6EE]/88 to-transparent transition-opacity duration-500 ${
          atTop ? "opacity-100" : "opacity-0"
        }`}
      />
      <motion.button
        type="button"
        initial={{ opacity: 0 }}
        animate={{ opacity: atTop ? 1 : 0 }}
        transition={{ delay: atTop ? 0.3 : 0, duration: 0.5 }}
        aria-label="Scroll down to the invitation"
        aria-hidden={!atTop}
        tabIndex={atTop ? 0 : -1}
        data-testid="scroll-cue"
        data-visible={atTop}
        className={`fixed left-1/2 -translate-x-1/2 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex flex-col items-center gap-1.5 px-5 pt-2 pb-1 rounded-full cursor-pointer text-[#856224] hover:text-[#132E22] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059] ${
          atTop ? "" : "pointer-events-none"
        }`}
        onClick={() => scrollToSection("hosts-section")}
      >
        <motion.span
          data-testid="scroll-arrow"
          className="flex items-center justify-center w-9 h-9 rounded-full border border-[#C5A059]/80 bg-[#FFFDF9]/95 shadow-[0_4px_12px_-4px_rgba(123,92,36,0.28)]"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.25, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-[#9E7831]" strokeWidth={1.9} />
        </motion.span>
      </motion.button>
    </section>
  );
}
