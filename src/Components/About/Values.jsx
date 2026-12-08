import React from "react";
import { motion } from "framer-motion";
import { Heart, Users, Globe2 } from "lucide-react";

const values = [
  {
    icon: <Heart className="text-pink-500 w-10 h-10 mx-auto" />,
    title: "Compassion",
    text: "We act with empathy and kindness in every initiative, ensuring that human dignity remains at the center of our work.",
  },
  {
    icon: <Users className="text-purple-600 w-10 h-10 mx-auto" />,
    title: "Collaboration",
    text: "We believe in the power of teamwork and shared goals to amplify impact.",
  },
  {
    icon: <Globe2 className="text-green-600 w-10 h-10 mx-auto" />,
    title: "Inclusion",
    text: "We promote accessibility, equal rights, and opportunities for all — regardless of background or ability.",
  },
];

export default function Values() {
  return (
    <section className="py-24 bg-[#faf6fc]">
      <motion.div
        className="max-w-6xl mx-auto px-6 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl lg:text-6xl font-bold text-purple-900">Our Mission & Values</h2>
        <p className="mt-3 text-gray-600 max-w-3xl mx-auto text-lg">
          We strive to build an inclusive society where every person, regardless of ability,
          can live with dignity, independence, and opportunity.
        </p>

        <div className="colorful-card-grid mt-12 grid md:grid-cols-3 gap-8">
          {values.map((item, i) => (
            <motion.div
              key={i}
              className="polished-card p-8"
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.7 }}
              viewport={{ once: true }}
            >
              <div className="color-card-icon mx-auto grid h-16 w-16 place-items-center rounded-2xl">
                {item.icon}
              </div>
              <h3 className="mt-4 text-2xl font-bold text-purple-900">{item.title}</h3>
              <p className="text-gray-600 mt-2 text-base">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
