"use client";

import { Heart, ArrowUp } from "lucide-react";
import { SHOW_FLORAL_ART } from "@/lib/features";
import {
  FloralDivider,
  MonogramBadge,
} from "./Ornaments";

export default function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative pt-22 pb-16 px-4 sm:px-6 border-t border-[#C5A059]/45 bg-gradient-to-b from-[#FAF6EE] via-[#F4ECE0]/72 to-[#ECE0CC]/85 text-center overflow-hidden">
      {/* Subtle top secondary champagne-gold hairline */}
      <div
        aria-hidden="true"
        className="absolute top-[6px] inset-x-0 h-[1px] bg-[#C5A059]/28 pointer-events-none"
      />
      {/* Matching luxury stationery side & bottom double hairline frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 bottom-3 top-3 sm:inset-x-5 sm:bottom-5 sm:top-4 md:inset-x-6 lg:inset-x-8 lg:bottom-6 border-x border-b border-[#C5A059]/50 rounded-b-[2px] z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[17px] bottom-[17px] top-[17px] sm:inset-x-[26px] sm:bottom-[26px] sm:top-[22px] md:inset-x-[31px] lg:inset-x-[40px] lg:bottom-[32px] border-x border-b border-[#C5A059]/25 rounded-b-[1px] z-0"
      />

      {SHOW_FLORAL_ART && (
      <>
      {/* Matching Cream, Emerald & Gold Magnolia Bottom Corner Garlands */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/floral-frame-bottom.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        referrerPolicy="no-referrer"
        className="pointer-events-none select-none absolute bottom-1 left-1 sm:bottom-2 sm:left-2 md:bottom-3 md:left-3 lg:bottom-4 lg:left-4 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 lg:w-72 lg:h-72 xl:w-80 xl:h-80 object-contain drop-shadow-[0_4px_10px_rgba(19,46,34,0.08)] z-0"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/floral-frame-bottom.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        referrerPolicy="no-referrer"
        className="pointer-events-none select-none absolute bottom-1 right-1 sm:bottom-2 sm:right-2 md:bottom-3 md:right-3 lg:bottom-4 lg:right-4 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 lg:w-72 lg:h-72 xl:w-80 xl:h-80 object-contain -scale-x-100 drop-shadow-[0_4px_10px_rgba(19,46,34,0.08)] z-0"
      />
      </>
      )}

      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
        <MonogramBadge className="mb-6" />

        {/* Mobile: name / & / name, stacked and centred. From sm up it sits on one line. */}
        <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#132E22] font-normal tracking-wide leading-tight">
          <span className="block sm:inline">Arun Marshlin</span>{" "}
          <span
            data-testid="footer-ampersand"
            className="block my-1 text-center font-script italic text-[#C5A059] text-4xl sm:inline sm:my-0 sm:font-serif sm:not-italic sm:text-[#132E22] sm:text-4xl md:text-5xl"
          >
            &amp;
          </span>{" "}
          <span className="block sm:inline">Gnana Bensiya</span>
        </h3>

        <FloralDivider className="my-5" />

        {/* One unbroken line from sm up; on phones it wraps evenly rather than leaving a lone word */}
        <p className="font-serif italic text-lg sm:text-xl md:text-2xl text-[#3E372F] mx-auto leading-relaxed text-balance sm:whitespace-nowrap">
          &ldquo;Clothe yourselves with love, for it is a perfect bond of
          union&rdquo;
        </p>
        <p className="mt-2.5 text-xs sm:text-sm uppercase tracking-[0.28em] text-[#856224] font-semibold font-sans">
          Colossians 3:14
        </p>

        <a
          href="https://maps.app.goo.gl/egGVsMvbf6EXfVQk6?g_st=ac"
          target="_blank"
          rel="noopener noreferrer"
          title="Open Illikkal Convention Center in Google Maps"
          className="text-[13px] sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.24em] leading-relaxed text-[#7A5B22] hover:text-[#132E22] font-semibold font-sans mt-5 inline-flex items-center justify-center gap-1 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059] rounded-sm"
        >
          <span>January 16, 2027 • Illikkal Convention Center, Kerala</span>
        </a>

        {/* Engraved champagne-and-emerald wedding crest mark */}
        <div className="mt-7 inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-gradient-to-r from-[#193A2B] via-[#132E22] to-[#0E2419] text-[#F4E2B0] text-sm sm:text-base font-serif tracking-[0.2em] uppercase border border-[#D4B46A]/55 shadow-[0_10px_24px_-10px_rgba(11,32,22,0.45)]">
          <span>#MarshlinWedsBensiya</span>
        </div>

        {/* Back to top button */}
        <button
          onClick={scrollToTop}
          type="button"
          aria-label="Back to top"
          className="mt-8 w-11 h-11 inline-flex items-center justify-center rounded-full btn-ivory-luxury text-[#856224] hover:text-[#132E22] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059]"
        >
          <ArrowUp className="w-4 h-4" strokeWidth={1.85} />
        </button>

        <p className="text-xs sm:text-sm text-[#645A4E] font-sans mt-6 flex flex-wrap items-center gap-1.5 justify-center tracking-[0.025em]">
          <span>Made with</span>
          <Heart
            className="w-3.5 h-3.5 text-[#B58D3E] fill-[#C5A059] inline"
            aria-hidden="true"
          />
          <span>to celebrate Marshlin &amp; Bensiya</span>
        </p>
      </div>
    </footer>
  );
}
