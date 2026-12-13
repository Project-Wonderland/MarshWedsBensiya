"use client";

import { motion } from "framer-motion";

export default function VerseSection({ className = "" }: { className?: string }) {
  return (
    <section
      id="verse-section"
      aria-label="Our wedding verse"
      className={`relative px-4 max-w-3xl mx-auto text-center ${className}`}
    >
      <motion.figure
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-80px" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center"
      >
        <blockquote className="font-serif italic font-normal text-[1.22rem] sm:text-2xl md:text-[1.8rem] text-[#132E22] leading-[1.32] max-w-2xl text-balance tracking-[0.012em]">
          &ldquo;A threefold cord cannot quickly be torn apart.&rdquo;
        </blockquote>

        <cite className="mt-1.5 md:mt-2 not-italic text-[11px] sm:text-xs uppercase tracking-[0.32em] text-[#856224] font-semibold font-sans">
          Ecclesiastes 4:12
        </cite>

        <div
          aria-hidden="true"
          className="flex items-center justify-center gap-3 my-2.5 md:my-3.5"
        >
          <span className="h-[1px] w-14 md:w-24 bg-gradient-to-r from-transparent to-[#B89042]/85" />
          <span className="h-1.5 w-1.5 rotate-45 border border-[#9E7831] bg-[#FFFDF9]" />
          <span className="h-[1px] w-14 md:w-24 bg-gradient-to-l from-transparent to-[#B89042]/85" />
        </div>

        <figcaption className="text-xs sm:text-[13.5px] text-[#4A4137] max-w-xl mx-auto font-sans font-normal leading-relaxed tracking-[0.02em] text-balance">
          With Jehovah at the centre of our lives, we begin our journey together.
        </figcaption>
      </motion.figure>
    </section>
  );
}
