"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, ExternalLink, Copy, Check } from "lucide-react";
import { CornerFlourish, FloralDivider, SectionEyebrow } from "./Ornaments";

// Hanging blossoms for the flower pergola (x, bloom centre y, bloom radius).
const PERGOLA_VINES = [
  { x: 46, cy: 58, r: 3.2 },
  { x: 60, cy: 72, r: 3.4 },
  { x: 74, cy: 50, r: 3 },
  { x: 86, cy: 66, r: 3.4 },
  { x: 100, cy: 56, r: 3.2 },
  { x: 114, cy: 46, r: 3 },
];

const PERGOLA_LEAVES = [
  { cx: 50, cy: 42, rot: 30 },
  { cx: 56, cy: 56, rot: -30 },
  { cx: 78, cy: 40, rot: -30 },
  { cx: 82, cy: 52, rot: 30 },
  { cx: 104, cy: 44, rot: 30 },
  { cx: 110, cy: 38, rot: -30 },
];

function FlowerPergolaMark() {
  return (
    <svg
      viewBox="0 0 160 112"
      className="w-36 sm:w-44 h-auto text-[#B58D3E] mx-auto md:mx-0 shrink-0"
      fill="none"
      aria-hidden="true"
    >
      {/* Stepped platform */}
      <rect x="8" y="103" width="144" height="5" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.85" />
      <rect x="18" y="98" width="124" height="5" stroke="currentColor" strokeWidth="1" strokeOpacity="0.8" />

      {/* Posts, top beam and rafter ends */}
      <g stroke="currentColor" strokeWidth="1" strokeOpacity="0.85" strokeLinecap="round" strokeLinejoin="round">
        <rect x="30" y="30" width="6" height="68" />
        <rect x="124" y="30" width="6" height="68" />
        <rect x="24" y="24" width="112" height="6" strokeWidth="1.2" />
        <path d="M40 24 V18 M56 24 V18 M72 24 V18 M88 24 V18 M104 24 V18 M120 24 V18" strokeOpacity="0.7" />
      </g>

      {/* Hanging vines */}
      <g stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.7" strokeLinecap="round">
        {PERGOLA_VINES.map((v) => (
          <line key={v.x} x1={v.x} y1="30" x2={v.x} y2={v.cy - v.r} />
        ))}
      </g>
      <g fill="#2B563F" fillOpacity="0.55">
        {PERGOLA_LEAVES.map((l, i) => (
          <ellipse
            key={i}
            cx={l.cx}
            cy={l.cy}
            rx="3.6"
            ry="1.5"
            transform={`rotate(${l.rot} ${l.cx} ${l.cy})`}
          />
        ))}
      </g>

      {/* Blossoms */}
      <g stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.9">
        {PERGOLA_VINES.map((v) => (
          <circle key={v.x} cx={v.x} cy={v.cy} r={v.r} />
        ))}
      </g>
      <g fill="currentColor" fillOpacity="0.85">
        {PERGOLA_VINES.map((v) => (
          <circle key={v.x} cx={v.x} cy={v.cy} r="0.9" />
        ))}
      </g>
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

              <FlowerPergolaMark />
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
