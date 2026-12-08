import React, { useState } from "react";
import { motion } from "framer-motion";

const galleryImages = [
  "/bg-1.webp", "/bg-2.webp", "/bg-3.webp",
  "/bg-1.webp", "/bg-2.webp", "/bg-3.webp",
  "/bg-1.webp", "/bg-2.webp", "/bg-3.webp",
  "/bg-1.webp", "/bg-2.webp", "/bg-3.webp",
];

export default function GalleryGrid() {
  const [visibleCount, setVisibleCount] = useState(6);

  return (
    <section className="pt-32 pb-24 bg-gradient-to-b from-[#faf6fc] via-white to-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-extrabold text-purple-900">Our Gallery</h1>
          <p className="mt-3 text-gray-500 text-lg">Inspiring change through every captured moment.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {galleryImages.slice(0, visibleCount).map((img, i) => (
            <motion.div
              key={i}
              className="group w-full aspect-[16/10] overflow-hidden rounded-2xl border border-gray-200 shadow-md bg-gray-100"
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <img
                src={img}
                alt={`Navswagath Foundation community initiative ${i + 1}`}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
          ))}
        </div>

        {/* Buttons */}
        <div className="text-center mt-8 flex justify-center gap-4 flex-wrap">
          {visibleCount < galleryImages.length && (
            <motion.button
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setVisibleCount((prev) => Math.min(prev + 3, galleryImages.length))}
              className="brand-button !rounded-full"
            >
              Load More
            </motion.button>
          )}
          {visibleCount > 6 && (
            <motion.button
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setVisibleCount(6)}
              className="outline-button !rounded-full"
            >
              Show Less
            </motion.button>
          )}
        </div>
      </div>
    </section>
  );
}
