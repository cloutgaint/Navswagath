import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { displayRazorpay } from "../../utils/razorPayHandler";
import logo from "../../assets/Logo.png";

const navLinks = [
  { label: "Home", href: "/home" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/program" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [donateAmount, setDonateAmount] = useState("");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Lock scroll
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isModalOpen]);

  const handleOpenModal = () => {
    setIsModalOpen(true);
    setOpen(false);
  };

  const handleFinalPayment = () => {
    if (!donateAmount || donateAmount <= 0) {
      alert("Please enter a valid amount.");
      return;
    }

    setIsModalOpen(false);
    displayRazorpay(Number(donateAmount));
    setDonateAmount("");
  };

  return (
    <>
      {/* ✅ HEADER ONLY NAVBAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 ${
          isScrolled
            ? "bg-white/90 backdrop-blur-md shadow-md py-2"
            : "py-3"
        }`}
      >
        <nav
          className={`max-w-screen-xl mx-auto flex items-center justify-between px-4 sm:px-6 h-16 ${
            isScrolled
              ? ""
              : "rounded-full bg-white/80 backdrop-blur-lg border border-[#6A1B9A]/10 shadow-lg"
          }`}
        >
          {/* Logo */}
          <a href="/home">
            <img src={logo} alt="NavSwagath Ability Foundation" className="h-9 w-auto sm:h-12" />
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-semibold text-gray-700 hover:text-[#6A1B9A]"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Buttons */}
          <div className="hidden md:flex gap-3">
            <button
              onClick={handleOpenModal}
              className="bg-green-500 text-white px-5 py-2 rounded-full font-bold"
            >
              Donate Now
            </button>
          </div>

          {/* Mobile */}
          <button onClick={() => setOpen(!open)} className="md:hidden">
            {open ? <X /> : <Menu />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {open && (
          <div className="absolute top-20 left-4 right-4 bg-white p-5 rounded-xl shadow-lg border border-gray-100">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-3 px-2 font-semibold text-gray-700 border-b border-gray-100 last:border-b-0"
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={handleOpenModal}
              className="mt-3 w-full bg-green-500 text-white px-5 py-3 rounded-lg font-bold"
            >
              Donate Now
            </button>
          </div>
        )}
      </header>

      {/* ✅ MODAL OUTSIDE HEADER */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row w-full max-w-3xl">

            {/* Image */}
            <div className="md:w-1/2 h-48 md:h-auto">
              <img
                src="/donate.jpg"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-6 md:w-1/2">
              <h3 className="text-xl font-bold mb-2">
                Support our mission
              </h3>

              <input
                type="number"
                value={donateAmount}
                onChange={(e) => setDonateAmount(e.target.value)}
                className="w-full p-3 border rounded-xl mb-4"
                placeholder="₹ 0.00"
              />

              <div className="flex gap-3">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 bg-gray-200 py-2 rounded"
                >
                  Cancel
                </button>

                <button
                  onClick={handleFinalPayment}
                  className="flex-1 bg-green-500 text-white py-2 rounded"
                >
                  Continue
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
}