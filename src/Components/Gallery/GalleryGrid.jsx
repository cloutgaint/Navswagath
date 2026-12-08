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
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-purple-900">Our Gallery</h2>
          <p className="mt-3 text-gray-500 text-lg">Inspiring change through every captured moment.</p>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          {galleryImages.slice(0, visibleCount).map((img, i) => (
            <motion.div
              key={i}
              className="w-full aspect-[16/9] overflow-hidden rounded-xl shadow-lg bg-gray-100 cursor-pointer"
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <img
                src={img}
                alt={`gallery-${i}`}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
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
              className="bg-[#6A1B9A] text-white px-6 py-2 rounded-full font-semibold hover:brightness-110 transition"
            >
              Load More
            </motion.button>
          )}
          {visibleCount > 6 && (
            <motion.button
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setVisibleCount(6)}
              className="bg-gray-200 text-[#6A1B9A] px-6 py-2 rounded-full font-semibold hover:bg-gray-300 transition"
            >
              Show Less
            </motion.button>
          )}
        </div>
      </div>
    </section>
  );
}