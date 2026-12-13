"use client";

import { motion } from "framer-motion";
import { CornerFlourish, FloralDivider, SectionEyebrow } from "./Ornaments";

function BotanicalCrestMark() {
  return (
    <svg
      viewBox="0 0 48 24"
      className="w-12 h-6 mx-auto mb-3.5 text-[#B58D3E]"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 12 H18 M30 12 H44"
        stroke="currentColor"
        strokeWidth="0.95"
        strokeOpacity="0.72"
      />
      <path
        d="M24 4 C26 8 28 10 31 12 C28 14 26 16 24 20 C22 16 20 14 17 12 C20 10 22 8 24 4 Z"
        stroke="currentColor"
        strokeWidth="1.05"
        fill="#FFFDF9"
      />
      <circle cx="24" cy="12" r="1.7" fill="currentColor" />
    </svg>
  );
}

export default function HostsSection() {
  return (
    <section
      id="hosts-section"
      className="relative py-22 md:py-28 px-4 sm:px-6 md:px-8 max-w-5xl mx-auto"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-80px" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-14 md:mb-16"
      >
        <SectionEyebrow label="With Our Families" />

        <h2 className="text-3xl sm:text-4xl md:text-[3.15rem] font-serif font-normal text-[#132E22] tracking-[0.015em] leading-[1.15] text-balance">
          Together in Love &amp; Gratitude
        </h2>

        <FloralDivider className="my-4.5" />

        <p className="text-[15px] sm:text-base md:text-[1.12rem] text-[#453D34] max-w-2xl mx-auto font-serif italic leading-[1.68] text-balance">
          &ldquo;Together with Our families, we invite you to share in our joy
          and gratitude as we unite our lives and exchange our vows in the
          presence of Jehovah and loved ones.&rdquo;
        </p>
      </motion.div>

      {/* Parents Stationery Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-10 items-stretch">
        {/* Groom's Parents Card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-60px" }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative glass-card stationery-inset rounded-xl px-8 py-11 md:px-12 md:py-13 text-center flex flex-col justify-between transition-transform duration-300 hover:-translate-y-0.5"
        >
          <CornerFlourish position="top-left" />
          <CornerFlourish position="bottom-right" />

          <div>
            <BotanicalCrestMark />

            <span className="text-[11px] uppercase tracking-[0.3em] text-[#856224] font-semibold font-sans block mb-5">
              Groom&apos;s Parents
            </span>

            <h3 className="text-[2rem] md:text-[2.35rem] font-serif font-normal text-[#132E22] leading-[1.18] tracking-[0.015em]">
              Vijaya Kumar
              <span className="block my-1.5 text-3xl md:text-[2.2rem] font-script gold-gradient-text leading-none">
                &amp;
              </span>
              Nirmala
            </h3>
          </div>

          <div className="flex flex-col items-center">
            <div
              aria-hidden="true"
              className="flex items-center justify-center gap-3 my-7"
            >
              <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#B89042]/75" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#B89042]" />
              <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#B89042]/75" />
            </div>

            <p className="text-[15px] sm:text-base text-[#4A4137] font-serif italic leading-relaxed mb-3.5 max-w-[19rem] mx-auto text-balance">
              With heartfelt joy, invite you to celebrate the wedding of their
              beloved son
            </p>

            <p className="text-[1.7rem] md:text-[1.9rem] font-serif font-medium text-[#132E22] tracking-[0.035em] leading-snug">
              Arun Marshlin
            </p>
            <span
              aria-hidden="true"
              className="mt-2 h-[1.5px] w-16 bg-gradient-to-r from-transparent via-[#C5A059]/85 to-transparent"
            />
          </div>
        </motion.div>

        {/* Bride's Parents Card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-60px" }}
          transition={{ duration: 0.9, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="relative glass-card stationery-inset rounded-xl px-8 py-11 md:px-12 md:py-13 text-center flex flex-col justify-between transition-transform duration-300 hover:-translate-y-0.5"
        >
          <CornerFlourish position="top-right" />
          <CornerFlourish position="bottom-left" />

          <div>
            <BotanicalCrestMark />

            <span className="text-[11px] uppercase tracking-[0.3em] text-[#856224] font-semibold font-sans block mb-5">
              Bride&apos;s Parents
            </span>

            <h3 className="text-[2rem] md:text-[2.35rem] font-serif font-normal text-[#132E22] leading-[1.18] tracking-[0.015em]">
              Vincent Paulraj
              <span className="block my-1.5 text-3xl md:text-[2.2rem] font-script gold-gradient-text leading-none">
                &amp;
              </span>
              Prakasi
            </h3>
          </div>

          <div className="flex flex-col items-center">
            <div
              aria-hidden="true"
              className="flex items-center justify-center gap-3 my-7"
            >
              <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#B89042]/75" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#B89042]" />
              <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#B89042]/75" />
            </div>

            <p className="text-[15px] sm:text-base text-[#4A4137] font-serif italic leading-relaxed mb-3.5 max-w-[19rem] mx-auto text-balance">
              With warm blessings, cordially invite you to celebrate the wedding
              of their beloved daughter
            </p>

            <p className="text-[1.7rem] md:text-[1.9rem] font-serif font-medium text-[#132E22] tracking-[0.035em] leading-snug">
              Gnana Bensiya
            </p>
            <span
              aria-hidden="true"
              className="mt-2 h-[1.5px] w-16 bg-gradient-to-r from-transparent via-[#C5A059]/85 to-transparent"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
