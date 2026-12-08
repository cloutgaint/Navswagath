import React from "react";

export default function Impact() {
  return (
   <section className="py-24 bg-gradient-to-br from-[#42105f] via-[#6A1B9A] to-[#541378] text-white text-center overflow-hidden">
  <h2 className="text-4xl font-bold">Our Impact</h2>

  <p className="mt-3 text-purple-200">
    Making a real difference in people's lives
  </p>

  <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto px-5">
    {[
      { n: "500+", t: "Lives Supported" },
      { n: "100+", t: "Assistive Devices" },
      { n: "50+", t: "Students Helped" },
      { n: "20+", t: "Health Camps" },
    ].map((item, i) => (
      <div
        key={i}
        className="group p-5 sm:p-6 rounded-2xl bg-white/10 backdrop-blur border border-white/20 hover:bg-white/15 hover:-translate-y-1 transition-all duration-300"
      >
        <h3 className="text-3xl sm:text-4xl font-bold group-hover:scale-105 transition">
          {item.n}
        </h3>
        <p className="mt-2 text-sm text-purple-100">
          {item.t}
        </p>
      </div>
    ))}
  </div>
</section>
  );
}
