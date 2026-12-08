import React from "react";
import {
  HeartHandshake,
  BookOpen,
  Stethoscope,
  Briefcase,
  Users,
  Leaf,
} from "lucide-react";

const programs = [
  {
    t: "Habilitation & Rehabilitation",
    d: "Therapy services, assistive devices, and rehabilitation support for persons with disabilities.",
    icon: <HeartHandshake className="w-6 h-6" />,
  },
  {
    t: "Education Support",
    d: "Inclusive education, scholarships, books, and digital learning tools.",
    icon: <BookOpen className="w-6 h-6" />,
  },
  {
    t: "Healthcare & Medical Aid",
    d: "Health camps, medical assistance, and preventive healthcare awareness.",
    icon: <Stethoscope className="w-6 h-6" />,
  },
  {
    t: "Skill Development & Livelihood",
    d: "Vocational training, digital skills, and employment opportunities.",
    icon: <Briefcase className="w-6 h-6" />,
  },
  {
    t: "Women Empowerment",
    d: "Skill training, self-help groups, and financial independence programs.",
    icon: <Users className="w-6 h-6" />,
  },
  {
    t: "Rural Development",
    d: "Improving sanitation, water access, and sustainable rural livelihoods.",
    icon: <Leaf className="w-6 h-6" />,
  },
];

export default function Programs() {
  return (
    <>
      {/* 🔥 HERO SECTION */}
      <section className="relative min-h-[420px] sm:min-h-[480px] flex items-center justify-center text-center overflow-hidden px-5 py-24">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#6A1B9A] to-[#8E24AA]" />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Content */}
        <div className="relative z-10 px-6 mt-10">
          <h2 className="text-4xl md:text-6xl font-extrabold text-white">
            Empowering Lives Through Action
          </h2>
          <p className="mt-4 text-lg md:text-xl text-purple-100 max-w-2xl mx-auto">
            We create meaningful programs that support education, welfare, and
            inclusive growth for communities.
          </p>

          <a
            href="#programs"
            className="outline-button mt-7 !bg-white !border-white"
          >
            Explore Programs ↓
          </a>
        </div>
      </section>

      {/* 🔥 PROGRAMS SECTION */}
      <section id="programs" className="py-20 bg-gradient-to-b from-white to-gray-50 text-gray-900">
        <div className="max-w-screen-xl mx-auto px-5 sm:px-8 lg:px-10">

          {/* Heading */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-center text-[#4A148C]">
            Our Programs
          </h2>
          <p className="text-center mt-4 text-gray-600 max-w-2xl mx-auto">
            We focus on creating sustainable impact through inclusive programs
            that empower individuals and communities.
          </p>

          {/* Cards */}
          <div className="colorful-card-grid mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((c) => (
              <div
                key={c.t}
                className="polished-card group relative rounded-3xl p-7 sm:p-8"
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#6A1B9A]/10 to-[#8E24AA]/10 opacity-0 group-hover:opacity-100 transition"></div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="color-card-icon w-14 h-14 flex items-center justify-center rounded-xl bg-[#6A1B9A]/10 text-[#6A1B9A] mb-4">
                    {c.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-[#4A148C] mb-3 group-hover:text-[#6A1B9A]">
                    {c.t}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed">
                    {c.d}
                  </p>

                  {/* Hover line */}
                  <div className="mt-4 h-1 w-0 bg-[#6A1B9A] group-hover:w-12 transition-all duration-300"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
