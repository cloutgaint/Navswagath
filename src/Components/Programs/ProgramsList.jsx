import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, HeartPulse, Users } from "lucide-react";

const programs = [
  {
    icon: <GraduationCap />,
    title: "Education Support",
    desc: "Inclusive education, assistive learning tools, scholarships, and classroom support.",
  },
  {
    icon: <HeartPulse />,
    title: "Healthcare & Rehabilitation",
    desc: "Medical camps, therapy programs, and rehabilitation services for people with disabilities.",
  },
  {
    icon: <Users />,
    title: "Social Welfare",
    desc: "Food distribution, livelihood support, and welfare programs for underprivileged communities.",
  },
];

export default function ProgramsList() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow hover:shadow-xl transition"
            >
              <div className="text-purple-700 w-10 h-10 mb-4">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold text-gray-900">
                {item.title}
              </h3>

              <p className="text-gray-600 mt-3 text-sm">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}