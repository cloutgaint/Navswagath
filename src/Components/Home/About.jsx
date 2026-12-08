import React from "react";
import { Globe2, Shield, Users } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 bg-white text-gray-900">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 items-center">

          {/* LEFT: copy + highlights */}
          <div>
            <h2 className="text-5xl lg:text-6xl font-bold text-[#6A1B9A]">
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
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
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
                  className="flex items-center rounded-2xl border border-[#6A1B9A]/20 bg-white px-3 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#6A1B9A]/10 text-[#6A1B9A]">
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
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-white bg-[#6A1B9A] hover:brightness-110 transition"
              >
                Explore Programs
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 border border-[#6A1B9A]/40 text-[#6A1B9A] hover:bg-[#6A1B9A]/10 transition"
              >
                Partner with Us
              </a>
            </div>
          </div>

          {/* RIGHT: image card */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-[#6A1B9A]/20 shadow-[0_12px_32px_rgba(106,27,154,0.12)]">
              <img
                src="/bg-1.webp"
                alt="NavSwagath community programs"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#6A1B9A]/25 via-transparent to-[#8E24AA]/25 mix-blend-multiply" />
            </div>

            {/* Caption card */}
            <div className="absolute -bottom-6 left-6 right-6">
              <div className="rounded-2xl  border-t-4 border-t-blue-600 bg-white/80 backdrop-blur px-4 py-3 shadow-md">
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