import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLocation } from "react-router-dom";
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
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [donateAmount, setDonateAmount] = useState("");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isModalOpen]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        setIsModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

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
      <header
        className={`fixed top-0 left-0 right-0 z-50 px-3 sm:px-4 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-xl border-b border-gray-200/80 shadow-sm py-1.5"
            : "py-3 sm:py-4"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className={`max-w-screen-xl mx-auto flex items-center justify-between px-4 sm:px-6 h-16 transition-all duration-300 ${
            isScrolled
              ? ""
              : "rounded-2xl sm:rounded-full bg-white/90 backdrop-blur-xl border border-white/70 shadow-lg"
          }`}
        >
          {/* Logo */}
          <a href="/home" aria-label="Navswagath Ability Foundation home" className="shrink-0 rounded-lg">
            <img src={logo} alt="NavSwagath Ability Foundation" className="h-10 w-auto object-contain sm:h-12" />
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-current={pathname === item.href || (item.href === "/home" && pathname === "/") ? "page" : undefined}
                className="site-header-link"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Buttons */}
          <div className="hidden md:flex gap-3">
            <button
              type="button"
              onClick={handleOpenModal}
              className="accent-button !min-h-0 !rounded-full !px-5 !py-2.5 text-sm"
            >
              Donate Now
            </button>
          </div>

          {/* Mobile */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="md:hidden inline-grid h-11 w-11 place-items-center rounded-xl text-gray-700 hover:bg-purple-50 hover:text-[#6A1B9A] transition"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {open && (
          <div id="mobile-navigation" className="modal-panel absolute top-[5.25rem] left-3 right-3 bg-white/98 backdrop-blur-xl p-3 rounded-2xl shadow-xl border border-gray-200 md:hidden">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === item.href || (item.href === "/home" && pathname === "/") ? "page" : undefined}
                className="block rounded-xl py-3 px-4 font-semibold text-gray-700 hover:bg-purple-50 hover:text-[#6A1B9A] transition"
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={handleOpenModal}
              className="accent-button mt-2 w-full"
            >
              Donate Now
            </button>
          </div>
        )}
      </header>

      {isModalOpen && (
        <div
          className="modal-backdrop fixed inset-0 z-[99999] flex items-center justify-center bg-[#160a1d]/70 backdrop-blur-sm p-4"
          role="presentation"
          onMouseDown={(event) => event.target === event.currentTarget && setIsModalOpen(false)}
        >
          <div className="modal-panel bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row w-full max-w-3xl" role="dialog" aria-modal="true" aria-labelledby="donation-title">

            {/* Image */}
            <div className="md:w-1/2 h-48 md:h-auto">
              <img
                src="/donate.jpg"
                alt="Supporting Navswagath Ability Foundation"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 md:w-1/2 flex flex-col justify-center">
              <h3 id="donation-title" className="text-2xl font-bold text-gray-900 mb-2">
                Support our mission
              </h3>

              <p className="mb-5 text-sm text-gray-600">Every contribution helps us create more inclusive opportunities.</p>

              <input
                type="number"
                value={donateAmount}
                onChange={(e) => setDonateAmount(e.target.value)}
                min="1"
                inputMode="decimal"
                aria-label="Donation amount in rupees"
                className="form-control mb-5 text-lg"
                placeholder="₹ 0.00"
              />

              <div className="flex gap-3">
                <button
                  onClick={() => setIsModalOpen(false)}
                  type="button"
                  className="outline-button flex-1"
                >
                  Cancel
                </button>

                <button
                  onClick={handleFinalPayment}
                  type="button"
                  className="accent-button flex-1"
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
