import React, { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";

// ✅ import your images
import leftBg from "../../assets/bg-left.jpeg";
import rightBg from "../../assets/bg-right.jpeg";

export default function ContactForm() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSend = (event) => {
    event?.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill all required fields");
      return;
    }

    const subject = encodeURIComponent(formData.subject || "Contact Request");

    const body = encodeURIComponent(
`Hello Navswagath Ability Foundation,

Name: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}

Regards,
${formData.name}`
    );

    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=navswagathabilityfundation@gmail.com&su=${subject}&body=${body}`,
      "_blank"
    );
  };

  return (
    <section className="bg-gradient-to-b from-[#faf6fc] to-white pt-32 pb-20 px-4 sm:px-6 md:px-12">

      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900">Get In Touch</h1>
        <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
          Let's collaborate to create impactful outcomes. Fill out the form below or reach
          out directly.
        </p>
      </div>

      {/* Container */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-[0.85fr_1.15fr] rounded-3xl border border-purple-100 shadow-lg overflow-hidden bg-white">

        {/* LEFT SIDE */}
        <div
          className="relative text-white p-7 sm:p-9 md:p-10 flex flex-col justify-center bg-cover bg-center min-h-[340px]"
          style={{ backgroundImage: `url(${leftBg})` }}
        >
          <div className="absolute inset-0 bg-[#6A1B9A]/80"></div>

          <div className="relative z-10">
            <h3 className="text-2xl font-semibold mb-4">Contact Information</h3>
            <p className="text-sm mb-6 text-purple-100">
              Reach out for partnerships, volunteering, or general queries.
            </p>

            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Phone size={18} aria-hidden="true" className="shrink-0" />
                <a href="tel:+917204967830" className="hover:text-green-200 transition">+91 7204967830</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} aria-hidden="true" className="shrink-0" />
                <a href="mailto:navswagathabilityfundation@gmail.com" className="break-all text-xs sm:text-sm hover:text-green-200 transition">navswagathabilityfundation@gmail.com</a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={28} aria-hidden="true" className="shrink-0" />
                <span>
                  Chennareddy Palli, Mamadugu, Gangavaram, Chittoor (dist), Andhra Pradesh, India
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div
          className="relative p-7 sm:p-9 md:p-10 bg-cover bg-center"
          style={{ backgroundImage: `url(${rightBg})` }}
        >
          <div className="absolute inset-0 bg-white/90"></div>

          <form className="relative z-10 space-y-5" onSubmit={handleSend}>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-semibold text-gray-800 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  autoComplete="name"
                  required
                  className="form-control"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-semibold text-gray-800 mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@example.com"
                  autoComplete="email"
                  required
                  className="form-control"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-sm font-semibold text-gray-800 mb-2">
                Subject
              </label>
              <input
                type="text"
                id="contact-subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="I want to collaborate"
                className="form-control"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-semibold text-gray-800 mb-2">
                Message
              </label>
              <textarea
                name="message"
                id="contact-message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                rows={4}
                required
                className="form-control resize-y"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="brand-button mt-2 w-full sm:w-auto"
            >
              Send Message
            </motion.button>

          </form>
        </div>
      </div>
    </section>
  );
}
