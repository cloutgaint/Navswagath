import React from "react";
import { motion } from "framer-motion";
import { Users, HeartPulse, GraduationCap, HandHelping } from "lucide-react";

const impacts = [
  {
    icon: <Users />,
    number: "500+",
    label: "Lives Impacted",
  },
  {
    icon: <GraduationCap />,
    number: "200+",
    label: "Students Supported",
  },
  {
    icon: <HeartPulse />,
    number: "150+",
    label: "Healthcare Beneficiaries",
  },
  {
    icon: <HandHelping />,
    number: "50+",
    label: "Volunteers Engaged",
  },
];

export default function Impact() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 text-center">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-4xl lg:text-5xl font-black text-gray-900"
        >
          Our <span className="text-purple-700">Impact</span>
        </motion.h2>

        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Measuring the difference we make through our programs and initiatives.
        </p>

        {/* Cards */}
        <div className="colorful-card-grid mt-12 grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {impacts.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="polished-card bg-purple-50/60 p-6"
            >
              <div className="color-card-icon mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl">
                {item.icon}
              </div>

              <h3 className="text-3xl font-black text-gray-900">
                {item.number}
              </h3>

              <p className="text-gray-600 mt-1 text-sm">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
