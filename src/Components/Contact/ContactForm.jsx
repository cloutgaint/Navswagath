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

  const handleSend = () => {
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
    <section className="bg-gradient-to-b from-purple-50 to-white py-16 px-4 sm:px-6 md:px-12">
      
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800">Get In Touch</h2>
        <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
          Let's collaborate to create impactful outcomes. Fill out the form below or reach
          out directly.
        </p>
      </div>

      {/* Container */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 rounded-3xl shadow-lg overflow-hidden">
        
        {/* LEFT SIDE */}
        <div
          className="relative text-white p-5 sm:p-8 md:p-10 flex flex-col justify-center bg-cover bg-center"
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
                <Phone size={18} />
                <span>+91 7204967830</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} />
                <span>navswagathabilityfundation@gmail.com</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={28} />
                <span>
                  Chennareddy Palli, Mamadugu, Gangavaram, Chittoor (dist), Andhra Pradesh, India
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div
          className="relative p-5 sm:p-8 md:p-10 bg-cover bg-center"
          style={{ backgroundImage: `url(${rightBg})` }}
        >
          <div className="absolute inset-0 bg-white/90"></div>

          <div className="relative z-10 space-y-5">
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-m text-black mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full border-b border-gray-300 focus:border-[#6A1B9A] outline-none py-2 bg-transparent"
                />
              </div>

              <div>
                <label className="block text-m text-black mb-1">
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@example.com"
                  className="w-full border-b border-gray-300 focus:border-[#6A1B9A] outline-none py-2 bg-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-m text-black mb-1">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="I want to collaborate"
                className="w-full border-b border-gray-300 focus:border-[#6A1B9A] outline-none py-2 bg-transparent"
              />
            </div>

            <div>
              <label className="block text-m text-black mb-1">
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                rows={3}
                className="w-full border-b border-gray-300 focus:border-[#6A1B9A] outline-none py-2 resize-none bg-transparent"
              />
            </div>

            <motion.button
              onClick={handleSend}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-4 bg-[#6A1B9A] text-white px-6 py-2 rounded-md font-medium hover:bg-[#8E24AA] transition"
            >
              Send Message
            </motion.button>

          </div>
        </div>
      </div>
    </section>
  );
}