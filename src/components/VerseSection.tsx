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
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-80px" }}
        transition={{ duration: 0.9 }}
        className="flex flex-col items-center"
      >
        <blockquote className="font-serif italic text-[clamp(14px,4.6vw,22px)] sm:text-2xl md:text-3xl text-[#132E22] leading-snug whitespace-nowrap">
          &ldquo;A threefold cord cannot quickly be torn apart.&rdquo;
        </blockquote>

        <cite className="mt-2 md:mt-3 not-italic text-xs sm:text-sm uppercase tracking-[0.2em] text-[#85642B] font-medium font-sans">
          Ecclesiastes 4:12
        </cite>

        <div
          aria-hidden="true"
          className="flex items-center justify-center gap-3 my-3 md:my-6"
        >
          <span className="h-[1px] w-12 md:w-24 bg-gradient-to-r from-transparent to-[#C5A059]" />
          <span className="h-2 w-2 rotate-45 bg-[#AA8440]" />
          <span className="h-[1px] w-12 md:w-24 bg-gradient-to-l from-transparent to-[#C5A059]" />
        </div>

        <figcaption className="text-xs sm:text-sm md:text-base text-[#524B42] max-w-md mx-auto font-sans leading-relaxed">
          With Jehovah at the centre of our lives, we begin our journey together.
        </figcaption>
      </motion.figure>
    </section>
  );
}
