import React from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const details = [
  { label: "Name",       value: "Navswagath Ability Foundation" },
  { label: "Type",       value: "Non-government, Non-profit Organization" },
  { label: "Registered", value: "4 November 2025" },
  { label: "ROC",        value: "Vijayawada (Registrar of Companies)" },
  { label: "Activity",   value: "Social work activities without accommodation (community welfare)" },
  { label: "Status",     value: "Active" },
  { label: "Address",    value: "Andhra Pradesh, India" },
];

const focusAreas = [
  "Community development initiatives",
  "Social welfare activities",
  "Support programs for people with disabilities or underprivileged groups",
  "Awareness and social service initiatives",
];

export default function OurStory() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Top: Who We Are */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-lg font-semibold text-[#6A1B9A]">
              Who We Are
            </span>
            <h2 className="mt-2 text-4xl lg:text-5xl font-black text-gray-900 leading-tight">
              A Foundation Built on{" "}
              <span className="text-[#6A1B9A]">Compassion</span>
            </h2>
            <p className="mt-5 text-gray-600 leading-relaxed text-lg">
              Navswagath Ability Foundation is a non-profit social organization in
              Andhra Pradesh, India, dedicated to social welfare activities. We work
              to promote inclusion, equity, and dignity for people with disabilities
              and underprivileged communities.
            </p>

            <div className="mt-6">
              <p className="text-gray-800 font-semibold text-base mb-4">Our work focuses on:</p>
              <ul className="space-y-3">
                {focusAreas.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3 text-gray-600 text-base"
                  >
                    <CheckCircle className="w-5 h-5 text-[#6A1B9A] shrink-0 mt-0.5" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden shadow-2xl"
          >
            <img
              src="/bg-3.webp"
              alt="Our Team"
              className="w-full h-[420px] object-cover hover:scale-105 transition-transform duration-700"
            />
          </motion.div>
        </div>

        {/* Bottom: Basic Details Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 rounded-3xl border border-[#6A1B9A]/15 bg-purple-50 p-8 shadow-sm"
        >
          <h3 className="text-xl font-bold text-[#4A148C] mb-6">Basic Details</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {details.map((d, i) => (
              <div key={i} className="flex flex-col gap-1">
                <span className="text-m font-semibold text-[#6A1B9A]">
                  {d.label}
                </span>
                <span className={`text-m text-gray-700 font-medium ${d.label === "Status" ? "text-green-600 font-bold" : ""}`}>
                  {d.value}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}