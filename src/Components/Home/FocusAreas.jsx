import React from "react";

const focus = [
  "Disability Empowerment",
  "Education Promotion",
  "Healthcare Support",
  "Skill Development",
  "Women Empowerment",
  "Rural Development",
];

export default function FocusAreas() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50 text-center">
  <h2 className="text-4xl font-bold text-[#6A1B9A]">
    Our Focus Areas
  </h2>

  <p className="mt-3 text-gray-600">
    Driving change through impactful initiatives
  </p>

  <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6 max-w-6xl mx-auto">
    {focus.map((item, i) => (
      <div
        key={i}
        className="group p-6 rounded-2xl bg-white border border-gray-200 
        shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
      >
        <div className="text-3xl mb-3 text-[#6A1B9A]">
          ✦
        </div>

        <p className="font-semibold text-lg text-gray-800 group-hover:text-[#6A1B9A]">
          {item}
        </p>
      </div>
    ))}
  </div>
</section>
  );
}