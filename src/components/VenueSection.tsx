"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, ExternalLink, Copy, Check } from "lucide-react";
import { CornerFlourish, FloralDivider, SectionEyebrow } from "./Ornaments";

function ArchitecturalPavilionMark() {
  return (
    <svg
      viewBox="0 0 180 120"
      className="w-36 sm:w-44 h-auto text-[#B58D3E] mx-auto md:mx-0 shrink-0"
      fill="none"
      aria-hidden="true"
    >
      {/* Delicate arched architectural sanctuary frame */}
      <path
        d="M24 106 V58 C24 26 52 10 90 10 C128 10 156 26 156 58 V106"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.82"
      />
      <path
        d="M34 106 V60 C34 34 58 20 90 20 C122 20 146 34 146 60 V106"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeOpacity="0.48"
      />
      {/* Classic columns & pediments */}
      <line x1="16" y1="106" x2="164" y2="106" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.85" />
      <line x1="54" y1="64" x2="54" y2="106" stroke="currentColor" strokeWidth="0.95" strokeOpacity="0.58" />
      <line x1="126" y1="64" x2="126" y2="106" stroke="currentColor" strokeWidth="0.95" strokeOpacity="0.58" />
      {/* Center lantern star & botanical emerald olive spray */}
      <path
        d="M90 36 L92.6 43 L99.5 45.5 L92.6 48 L90 55 L87.4 48 L80.5 45.5 L87.4 43 Z"
        fill="currentColor"
        fillOpacity="0.68"
      />
      <path
        d="M62 88 C74 82 84 82 90 88 C96 82 106 82 118 88"
        stroke="#2B563F"
        strokeWidth="1.05"
        strokeOpacity="0.8"
        strokeLinecap="round"
      />
      <ellipse cx="74" cy="83" rx="6" ry="2.5" fill="#2B563F" fillOpacity="0.55" transform="rotate(-18 74 83)" />
      <ellipse cx="106" cy="83" rx="6" ry="2.5" fill="#2B563F" fillOpacity="0.55" transform="rotate(18 106 83)" />
      <circle cx="90" cy="88" r="2.3" fill="currentColor" fillOpacity="0.9" />
    </svg>
  );
}

export default function VenueSection() {
  const [copied, setCopied] = useState(false);

  const venueAddress =
    "Illikkal Convention Center, Chudalappra, Puthuparamba Rd, Chudalappara, Kerala 676501";
  const googleMapsUrl = "https://maps.app.goo.gl/egGVsMvbf6EXfVQk6?g_st=ac";

  const handleCopyAddress = () => {
    try {
      navigator.clipboard?.writeText(venueAddress)?.catch(() => {
        // Fallback when clipboard access is blocked in an embedded preview.
      });
    } catch {
      // Ignore clipboard errors in restricted environments.
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="venue-section"
      className="relative w-full py-22 md:py-28 px-4 sm:px-6 bg-gradient-to-b from-[#F4EDE0]/60 via-[#EFE6D5]/78 to-[#F4EDE0]/60 border-t border-[#C5A059]/28"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-70px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-13 md:mb-15"
        >
          <SectionEyebrow label="The Location" />

          <h2 className="text-3xl sm:text-4xl md:text-[3.15rem] font-serif font-normal text-[#132E22] tracking-[0.015em] leading-[1.15]">
            Wedding Venue
          </h2>

          <FloralDivider className="my-4.5" />

          <p className="text-[15px] sm:text-base md:text-[1.12rem] text-[#453D34] max-w-xl mx-auto font-serif italic leading-[1.68] text-balance">
            Your presence and blessings would make our special day even more
            memorable as we begin this beautiful new chapter of life.
          </p>
        </motion.div>

        {/* Main Archival Venue Stationery Card (single .glass-card preserved) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-60px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-12 lg:max-w-3xl lg:w-full lg:mx-auto glass-card stationery-inset rounded-xl px-7 py-10 sm:px-11 sm:py-12 md:px-14 md:py-13 relative flex flex-col justify-between"
          >
            <CornerFlourish position="top-left" />
            <CornerFlourish position="bottom-right" />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-7 md:gap-10 text-center md:text-left">
              <div>
                <span className="text-[11px] uppercase tracking-[0.3em] text-[#856224] font-semibold font-sans block mb-3">
                  Destination
                </span>

                <h3 className="text-2xl sm:text-3xl md:text-[2.45rem] font-serif font-medium text-[#132E22] mb-3 leading-[1.18] tracking-[0.012em]">
                  Illikkal Convention Center
                </h3>

                <p className="text-base md:text-[1.08rem] text-[#352E27] font-sans font-medium tracking-[0.01em] mb-1">
                  Chudalappra, Puthuparamba Rd
                </p>
                <p className="text-sm text-[#5C5347] font-sans tracking-[0.025em]">
                  Chudalappara, Kerala 676501, India
                </p>
              </div>

              <ArchitecturalPavilionMark />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3.5 mt-9 pt-7 border-t border-[#C5A059]/34">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-emerald-luxury inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-sans font-semibold text-xs sm:text-[13px] uppercase tracking-[0.17em] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059]"
              >
                <MapPin
                  className="w-4 h-4 text-[#EFE0AE]"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <span>Open in Google Maps</span>
                <ExternalLink
                  className="w-3.5 h-3.5 text-[#FAF6EE]/80 ml-0.5"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </a>

              <button
                onClick={handleCopyAddress}
                type="button"
                className="btn-ivory-luxury inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-sans font-semibold text-xs sm:text-[13px] uppercase tracking-[0.17em] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059]"
              >
                {copied ? (
                  <>
                    <Check
                      className="w-4 h-4 text-emerald-700"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span className="text-emerald-800 font-semibold">
                      Address Copied!
                    </span>
                  </>
                ) : (
                  <>
                    <Copy
                      className="w-4 h-4 text-[#9E7831]"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
