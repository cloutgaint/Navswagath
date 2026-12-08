import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How can I start volunteering?",
    answer:
      "You can start by registering on our website or contacting our local chapters. We'll connect you with a cause that matches your skills and passion.",
  },
  {
    question: "Do I need any specific skills to volunteer?",
    answer:
      "Not necessarily! We have roles for everyone—from teaching and healthcare assistance to administrative support and awareness campaigns.",
  },
  {
    question: "Can I volunteer remotely?",
    answer:
      "Yes, we offer several online volunteering opportunities where you can contribute from anywhere—such as digital awareness and remote mentoring.",
  },
  {
    question: "Will I get a participation certificate?",
    answer:
      "Yes, all active volunteers receive a verified participation certificate acknowledging their contribution to the foundation's programs.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-start">

        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h4 className="text-lg font-semibold text-purple-600">
            Make a Difference
          </h4>
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mt-2">
            Why Start <span className="text-purple-700">Volunteering?</span>
          </h2>
          <p className="mt-4 text-gray-600 leading-relaxed max-w-md text-base">
            Volunteering is more than just giving your time—it's an opportunity to create
            positive change. It helps communities thrive while boosting your own confidence
            and compassion.
          </p>
          <p className="mt-3 text-gray-600 leading-relaxed max-w-md text-base">
            At NAVSWAGATH ABILITY FOUNDATION, we connect you with causes that matter—education,
            healthcare, empowerment, and more.
          </p>
        </motion.div>

        {/* Right FAQ card */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-xl border border-gray-200"
        >
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">
            Frequently Asked Questions
          </h3>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-3">
                <button
                  onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                  className="w-full flex justify-between items-center text-left"
                >
                  <span className="text-gray-800 font-medium text-base">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-purple-700 transition-transform duration-300 ${
                      activeIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {activeIndex === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-2 text-gray-600 text-sm leading-relaxed"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-8 flex items-center justify-between">
            <span className="text-gray-800 text-sm">Interested?</span>
            <motion.button
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.96 }}
              className="bg-green-500 hover:bg-green-600 text-white font-medium px-5 py-2 rounded-lg shadow transition"
            >
              Get Started
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}