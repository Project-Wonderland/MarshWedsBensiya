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
        <blockquote className="type-lead font-serif text-[#132E22] whitespace-nowrap">
          &ldquo;A threefold cord cannot quickly be torn apart.&rdquo;
        </blockquote>

        <cite className="type-label mt-2 not-italic text-[#85642B] font-sans">
          Ecclesiastes 4:12
        </cite>

        <figcaption className="type-detail font-sans text-[#524B42] max-w-xs sm:max-w-sm mt-4 [@media(max-height:780px)]:mt-2 text-balance">
          With Jehovah at the centre of our lives, we begin our journey together.
        </figcaption>
      </motion.figure>
    </section>
  );
}
