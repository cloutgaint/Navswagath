import React from "react";
import { motion } from "framer-motion";
import {
  HeartHandshake,
  GraduationCap,
  Stethoscope,
  Briefcase,
  Users,
  Baby,
  Leaf,
  Home,
  Scale,
  UserCheck,
  AlertTriangle,
  Trophy,
  Megaphone,
  Handshake,
  FlaskConical,
  Globe,
} from "lucide-react";

const objectives = [
  { icon: <HeartHandshake />, text: "Disability Empowerment" },
  { icon: <GraduationCap />, text: "Education Promotion" },
  { icon: <Briefcase />, text: "Skill Development & Livelihood" },
  { icon: <Stethoscope />, text: "Healthcare & Medical Support" },
  { icon: <Users />, text: "Women Empowerment" },
  { icon: <Baby />, text: "Child Welfare" },
  { icon: <Home />, text: "Rural Development" },
  { icon: <Leaf />, text: "Environmental Protection" },
  { icon: <Globe />, text: "Poverty Alleviation" },
  { icon: <Scale />, text: "Social Justice & Equality" },
  { icon: <UserCheck />, text: "Senior Citizen Welfare" },
  { icon: <AlertTriangle />, text: "Disaster Relief & Rehabilitation" },
  { icon: <Trophy />, text: "Promotion of Sports & Culture" },
  { icon: <Megaphone />, text: "Awareness & Advocacy" },
  { icon: <Handshake />, text: "Collaboration & Partnerships" },
  { icon: <FlaskConical />, text: "Research & Development" },
  { icon: <HeartHandshake />, text: "General Charitable Object" },
];

export default function Objectives() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-4xl lg:text-5xl font-black text-gray-900"
        >
          Our <span className="text-purple-700">Main Objectives</span>
        </motion.h2>

        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          We are committed to driving meaningful change through these core focus areas,
          ensuring inclusive growth and social impact.
        </p>

        {/* Grid */}
        <div className="mt-12 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {objectives.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-purple-50 border border-purple-100 rounded-2xl p-6 flex flex-col items-center text-center shadow-sm hover:shadow-lg transition"
            >
              <div className="text-purple-700 w-10 h-10 mb-3">
                {item.icon}
              </div>
              <p className="text-gray-800 font-medium text-sm">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}