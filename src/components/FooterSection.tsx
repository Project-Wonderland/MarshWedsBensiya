"use client";

import { motion } from "framer-motion";
import { Heart, ArrowUp } from "lucide-react";
import { MonogramBadge, FloralDivider } from "./Ornaments";

export default function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative pt-16 pb-12 px-4 border-t border-[#C5A059]/30 bg-gradient-to-b from-transparent to-[#F3ECE2]/60 text-center">
      <div className="max-w-3xl mx-auto flex flex-col items-center">
        <MonogramBadge className="mb-4" />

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

        <FloralDivider className="my-3" />

        {/* One unbroken line from sm up; on phones it wraps evenly rather than leaving a lone word */}
        <p className="font-serif italic text-lg sm:text-xl md:text-2xl text-[#524B42] mx-auto leading-relaxed text-balance sm:whitespace-nowrap">
          &ldquo;Clothe yourselves with love, for it is a perfect bond of union&rdquo;
        </p>
        <p className="mt-2 text-xs sm:text-sm uppercase tracking-[0.2em] text-[#85642B] font-medium font-sans">
          Colossians 3:14
        </p>

        <a
          href="https://maps.app.goo.gl/egGVsMvbf6EXfVQk6?g_st=ac"
          target="_blank"
          rel="noopener noreferrer"
          title="Open Illikkal Convention Center in Google Maps"
          className="text-[13px] sm:text-sm uppercase tracking-[0.18em] sm:tracking-[0.22em] leading-relaxed text-[#85642B] hover:text-[#132E22] font-medium font-sans mt-4 inline-flex items-center justify-center gap-1 text-center transition-colors"
        >
          <span>January 16, 2027 • Illikkal Convention Center, Kerala</span>
        </a>

        <div className="mt-6 inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#132E22] text-[#E5CD8B] text-sm sm:text-base font-serif tracking-widest uppercase shadow">
          <span>#MarshlinWedsBensiya</span>
        </div>

        {/* Back to top button */}
        <button
          onClick={scrollToTop}
          type="button"
          aria-label="Back to top"
          className="mt-8 p-3 rounded-full glass-card hover:bg-[#FAF7F2] text-[#85642B] hover:text-[#132E22] border border-[#C5A059]/40 transition shadow-sm hover:scale-110 active:scale-95"
        >
          <ArrowUp className="w-4 h-4" />
        </button>

        <p className="text-xs sm:text-sm text-[#8C8071] font-sans mt-5 flex flex-wrap items-center gap-1 justify-center">
          <span>Made with</span>
          <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" />
          <span>to celebrate Marshlin &amp; Bensiya</span>
        </p>
      </div>
    </footer>
  );
}
