import React from "react";
import {
  Accessibility,
  BookOpenCheck,
  BriefcaseBusiness,
  HandHeart,
  HeartPulse,
  Sprout,
} from "lucide-react";

const focusAreas = [
  {
    title: "Disability Empowerment",
    description:
      "Advancing accessibility, independence, and equal opportunities for people of all abilities.",
    icon: <Accessibility className="h-8 w-8" strokeWidth={1.8} aria-hidden="true" />,
    cardClass: "bg-violet-50 border-violet-100",
    iconClass: "bg-violet-100 text-violet-700",
  },
  {
    title: "Education Promotion",
    description:
      "Opening pathways to inclusive learning, educational resources, and brighter futures.",
    icon: <BookOpenCheck className="h-8 w-8" strokeWidth={1.8} aria-hidden="true" />,
    cardClass: "bg-sky-50 border-sky-100",
    iconClass: "bg-sky-100 text-sky-700",
  },
  {
    title: "Healthcare Support",
    description:
      "Connecting communities with essential care, rehabilitation, and health awareness.",
    icon: <HeartPulse className="h-8 w-8" strokeWidth={1.8} aria-hidden="true" />,
    cardClass: "bg-rose-50 border-rose-100",
    iconClass: "bg-rose-100 text-rose-700",
  },
  {
    title: "Skill Development",
    description:
      "Building practical skills and sustainable livelihood opportunities for lasting independence.",
    icon: <BriefcaseBusiness className="h-8 w-8" strokeWidth={1.8} aria-hidden="true" />,
    cardClass: "bg-amber-50 border-amber-100",
    iconClass: "bg-amber-100 text-amber-700",
  },
  {
    title: "Women Empowerment",
    description:
      "Supporting women with confidence, resources, and opportunities to lead and thrive.",
    icon: <HandHeart className="h-8 w-8" strokeWidth={1.8} aria-hidden="true" />,
    cardClass: "bg-fuchsia-50 border-fuchsia-100",
    iconClass: "bg-fuchsia-100 text-fuchsia-700",
  },
  {
    title: "Rural Development",
    description:
      "Strengthening rural communities through better resources and sustainable local growth.",
    icon: <Sprout className="h-8 w-8" strokeWidth={1.8} aria-hidden="true" />,
    cardClass: "bg-emerald-50 border-emerald-100",
    iconClass: "bg-emerald-100 text-emerald-700",
  },
];

export default function FocusAreas() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-[#faf6fc]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#6A1B9A]">
            Our Focus Areas
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600">
            Driving change through impactful initiatives
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map(
            ({ title, description, icon, cardClass, iconClass }) => (
              <article
                key={title}
                className={`group flex min-h-[250px] flex-col items-start rounded-3xl border p-7 text-left shadow-[0_8px_30px_rgba(53,28,68,0.06)] transition-all duration-300 ease-out hover:-translate-y-2 hover:border-[#6A1B9A]/20 hover:shadow-[0_20px_45px_rgba(106,27,154,0.14)] sm:p-8 ${cardClass}`}
              >
                <div
                  className={`grid h-16 w-16 place-items-center rounded-2xl shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 ${iconClass}`}
                >
                  {icon}
                </div>

                <h3 className="mt-6 text-xl font-extrabold leading-snug text-gray-950">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {description}
                </p>

                <div className="mt-auto pt-5" aria-hidden="true">
                  <div className="h-0.5 w-10 rounded-full bg-[#6A1B9A]/35 transition-all duration-300 group-hover:w-16 group-hover:bg-[#6A1B9A]" />
                </div>
              </article>
            )
          )}
        </div>
      </div>
    </section>
  );
}
