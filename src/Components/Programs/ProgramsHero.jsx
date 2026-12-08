import React from "react";
import { motion } from "framer-motion";

export default function ProgramsHero() {
  return (
    <section className="pt-36 pb-24 px-5 bg-gradient-to-br from-[#42105f] via-[#6A1B9A] to-[#541378] text-white text-center overflow-hidden">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl sm:text-5xl lg:text-6xl font-black"
      >
        Our Programs
      </motion.h1>

      <p className="mt-4 text-lg text-gray-200 max-w-2xl mx-auto">
        Transforming lives through education, healthcare, and social welfare initiatives.
      </p>
    </section>
  );
}
