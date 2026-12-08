import React from "react";
import { Globe2, Shield, Users } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white text-gray-900">
      <div className="max-w-screen-xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-2 items-center">

          {/* LEFT: copy + highlights */}
          <div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#541378]">
              About
            </h2>
            <div className="mt-3 h-1 w-24 rounded-full bg-gradient-to-r from-[#6A1B9A] to-[#8E24AA]" />

            <p className="mt-6 text-lg leading-relaxed text-gray-700 max-w-2xl">
              <span className="font-semibold text-[#6A1B9A]">
                NAVSWAGATH ABILITY FOUNDATION
              </span>{" "}
              advances habilitation & rehabilitation, education, healthcare, and
              livelihood pathways for people with disabilities—through community
              programs, CSR partnerships, and targeted social welfare projects.
            </p>

            {/* Highlights */}
            <ul className="colorful-card-grid mt-8 grid gap-4 sm:grid-cols-3">
              {[
                {
                  icon: <Shield className="h-6 w-6" />,
                  title: "80G · 12A",
                  sub: "Compliant",
                },
                {
                  icon: <Users className="h-6 w-6" />,
                  title: "Community-first",
                  sub: "People & families",
                },
                {
                  icon: <Globe2 className="h-6 w-6" />,
                  title: "Global collabs",
                  sub: "Allied partners",
                },
              ].map((item) => (
                <li
                  key={item.title}
                  className="polished-card flex items-center !rounded-2xl px-3 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="color-card-icon inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#6A1B9A]/10 text-[#6A1B9A]">
                      {item.icon}
                    </span>
                    <div>
                      <p className="text-m font-semibold text-gray-900">
                        {item.title}
                      </p>
                      <p className="text-xs text-gray-600">{item.sub}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#programs"
                className="brand-button"
              >
                Explore Programs
              </a>
              <a
                href="#contact"
                className="outline-button"
              >
                Partner with Us
              </a>
            </div>
          </div>

          {/* RIGHT: image card */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-[#6A1B9A]/15 shadow-[0_24px_60px_rgba(65,16,95,0.16)]">
              <img
                src="/bg-1.webp"
                alt="NavSwagath community programs"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#6A1B9A]/25 via-transparent to-[#8E24AA]/25 mix-blend-multiply" />
            </div>

            {/* Caption card */}
            <div className="absolute -bottom-8 left-4 right-4 sm:left-6 sm:right-6">
              <div className="rounded-2xl border border-white/70 border-t-4 border-t-[#20ad70] bg-white/90 backdrop-blur-xl px-5 py-4 shadow-md">
                <p className="text-m text-gray-700 ">
                  <span className="font-semibold text-[#6a1b9a]">Impact:</span>{" "}
                  Inclusive education, habilitation, and healthcare pathways
                  with transparent CSR alignment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
