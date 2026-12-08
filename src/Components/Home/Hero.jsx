import React from "react";
import { ArrowRight, Globe2, Shield, Users } from "lucide-react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

const slides = [
  {
    id: 1,
    title: (
      <>
        Empowering Abilities,{" "}
        <span className="text-[#6A1B9A]">Building Inclusive Communities.</span>
      </>
    ),
    body: "Supporting people with disabilities and special abilities — because every ability deserves recognition and opportunity.",
    image: "/bg-1.webp",
    gradient:
      "bg-[radial-gradient(circle_at_30%_20%,#6A1B9A_0%,transparent_40%),radial-gradient(circle_at_70%_20%,#8E24AA_0%,transparent_40%)]",
  },
  {
    id: 2,
    title: (
      <>
        Promoting{" "}
        <span className="text-[#6A1B9A]">Social Inclusion</span>{" "}
        & Equal Opportunities.
      </>
    ),
    body: "Breaking barriers and building bridges — we work toward a society where everyone participates with dignity and pride.",
    image: "/bg-2.webp",
    gradient:
      "bg-[radial-gradient(1200px_600px_at_20%_20%,#6A1B9A_0%,transparent_60%),radial-gradient(1200px_600px_at_80%_30%,#8E24AA_0%,transparent_60%)]",
  },
  {
    id: 3,
    title: (
      <>
        Improving{" "}
        <span className="text-[#6A1B9A]">Education, Skills & Livelihoods</span>{" "}
        for All.
      </>
    ),
    body: "Empowering disadvantaged groups through education, vocational skills, and sustainable livelihood pathways.",
    image: "/bg-3.webp",
    gradient:
      "bg-[radial-gradient(900px_500px_at_70%_20%,#6A1B9A_0%,transparent_60%),radial-gradient(900px_500px_at_30%_60%,#8E24AA_0%,transparent_60%)]",
  },
];

function Autoplay(slider, interval = 5000) {
  let t;
  const clear = () => clearTimeout(t);
  const next = () => {
    clear();
    t = setTimeout(() => slider?.next(), interval);
  };
  slider.on("created", next);
  slider.on("dragStarted", clear);
  slider.on("animationEnded", next);
  slider.on("updated", next);
}

export default function Hero() {
  const [sliderRef] = useKeenSlider(
    {
      loop: true,
      renderMode: "performance",
      defaultAnimation: {
        duration: 700,
        easing: (t) => 1 - Math.pow(1 - t, 3),
      },
      drag: true,
    },
    [Autoplay]
  );

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-gray-200 bg-gray-50"
    >
      <div
        ref={sliderRef}
        className="keen-slider w-full h-[88svh] min-h-[600px] max-h-[860px] sm:min-h-[650px]"
      >
        {slides.map((s) => (
          <div key={s.id} className="keen-slider__slide relative">
            {/* Background */}
            <div className="absolute inset-0 -z-10">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `url(${s.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  filter: "saturate(105%)",
                }}
              />
              <div
                className={`absolute inset-0 ${s.gradient} opacity-30 mix-blend-overlay`}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/65 to-white/20 md:from-white/85 md:via-white/45 md:to-transparent" />
            </div>

            {/* Content */}
            <div className="h-full flex items-center">
              <div className="w-full max-w-screen-xl mx-auto grid lg:grid-cols-2 items-center gap-10 px-5 sm:px-8 lg:px-10">
                <div className="py-10 pt-28 sm:py-12">
                  <h1 className="text-[2.65rem] sm:text-6xl lg:text-7xl font-extrabold leading-[1.06] tracking-[-0.045em] break-words text-gray-950">
                    {s.title}
                  </h1>
                  <p className="mt-6 text-base sm:text-xl leading-relaxed text-gray-700 max-w-2xl">
                    {s.body}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href="/contact"
                      className="brand-button"
                    >
                      Support Us <ArrowRight className="w-4 h-4" />
                    </a>
                    <a
                      href="/about"
                      className="outline-button"
                    >
                      About Us
                    </a>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-semibold text-[#541378]">
                    <span className="inline-flex items-center gap-2">
                      <Shield className="w-6 h-6 text-green-600 " />
                      Registered Nov 2025
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Users className="w-6 h-6 text-green-600" />
                      Community-first
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Globe2 className="w-6 h-6 text-green-600" />
                      Andhra Pradesh, India
                    </span>
                  </div>
                </div>

                {/* Right info card */}
                <div className="hidden lg:block">
                  <div className="rounded-3xl bg-white/75 backdrop-blur-xl border border-white/80 p-7 shadow-lg">
                    <p className="text-lg font-semibold text-[#6A1B9A]">
                      Our Focus Areas
                    </p>
                    <ul className="mt-3 space-y-3 text-gray-900 list-disc pl-5 text-m">
                      <li>Supporting people with disabilities and special abilities.</li>
                      <li>Promoting social inclusion and equal opportunities for all.</li>
                      <li>Improving education, skills, and livelihoods for disadvantaged groups.</li>
                    </ul>
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-xs text-black">
                        Registered under ROC Vijayawada · Active since November 2025
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
