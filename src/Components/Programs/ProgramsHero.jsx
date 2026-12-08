import React from "react";
import { motion } from "framer-motion";

export default function ProgramsHero() {
  return (
    <section className="py-24 bg-gradient-to-r from-purple-900 to-purple-700 text-white text-center">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl lg:text-6xl font-black"
      >
        Our Programs
      </motion.h1>

      <p className="mt-4 text-lg text-gray-200 max-w-2xl mx-auto">
        Transforming lives through education, healthcare, and social welfare initiatives.
      </p>
    </section>
  );
}