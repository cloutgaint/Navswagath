import React from "react";
import Navbar from "../Components/Home/Navbar";
import OurStory from "../Components/About/OurStory";
import Values from "../Components/About/Values";
import FAQ from "../Components/About/FAQ";
import Footer from "../Components/Footer/Footer";
import { motion } from "framer-motion";
import HeroBanner from "../Components/About/HeroBanner";
import Objectives from "../Components/About/Objectives";

export default function About() {
  return (
    <div className="font-sans text-gray-800 overflow-x-hidden">
      <Navbar />
      <HeroBanner />
      <OurStory />
      <Values />
      <FAQ />
      <Objectives />

      {/* CTA Banner */}
      <motion.section
        className="py-16 bg-purple-900 text-white text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl sm:text-5xl font-bold">
            Together, we can make a lasting difference.
          </h2>
          <p className="mt-3 text-gray-300 text-lg">
            Join our mission to build inclusive communities and transform lives.
          </p>
          <div className="mt-6">
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.96 }}
              className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg transition"
            >
              Become a Volunteer
            </motion.button>
          </div>
        </div>
      </motion.section>

      <Footer />
    </div>
  );
}