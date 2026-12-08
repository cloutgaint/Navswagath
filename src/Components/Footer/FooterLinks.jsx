import React, { useState } from "react";
import { displayRazorpay } from "../../utils/razorPayHandler";

export default function FooterLinks() {
  // State to control the visibility of the amount modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  // State to store the amount the user types
  const [donateAmount, setDonateAmount] = useState("");

  // Function called when user clicks 'Donate' or 'Donate Now'
  const handleOpenModal = (e) => {
    e.preventDefault();
    setIsModalOpen(true);
  };

  // Function called when user clicks 'Continue' inside the modal
  const handleFinalPayment = () => {
    if (!donateAmount || donateAmount <= 0) {
      alert("Please enter a valid amount to continue.");
      return;
    }
    
    // Close the modal and trigger Razorpay logic
    setIsModalOpen(false);
    displayRazorpay(donateAmount);
    setDonateAmount(""); // Clear input for next time
  };

  return (
    <>
      {/* Programs */}
      <div>
        <h4 className="font-semibold text-base text-gray-900">Programs</h4>
        <ul className="mt-4 space-y-2 text-sm text-gray-600">
          <li>
            <a href="#programs" className="hover:text-[#6A1B9A]">Habilitation & Rehab</a>
          </li>
          <li>
            <a href="#programs" className="hover:text-[#6A1B9A]">Education Support</a>
          </li>
          <li>
            <a href="#programs" className="hover:text-[#6A1B9A]">Social Welfare</a>
          </li>
        </ul>
      </div>

      {/* Quick Links */}
      <div>
        <h4 className="font-semibold text-base text-gray-900">Quick Links</h4>
        <ul className="mt-4 space-y-2 text-sm text-gray-600">
          <li><a href="#about" className="hover:text-[#6A1B9A]">About Us</a></li>
          <li><a href="/program" className="hover:text-[#6A1B9A]">CSR Partnerships</a></li>
          <li>
            <a href="#donate" className="hover:text-[#6A1B9A]" onClick={handleOpenModal}>
              Donate
            </a>
          </li>
          <li><a href="/contact" className="hover:text-[#6A1B9A]">Contact</a></li>
        </ul>
      </div>

      {/* Contact */}
      <div>
        <h4 className="font-semibold text-base text-gray-900">Contact</h4>
        <ul className="mt-4 space-y-2 text-lg text-gray-600">
          <li>Chennareddy Palli, Mamadugu, Gangavaram, Chittoor (dist), Andhra Pradesh, India</li>
          <li>
            <a href="mailto:navswagathabilityfundation@gmail.com" className="break-all hover:text-[#6A1B9A]">
              navswagathabilityfundation@gmail.com
            </a>
          </li>
          <li>
            <a href="tel:+917204967830" className="hover:text-[#6A1B9A]">
              +91 7204967830
            </a>
          </li>
          <li className="pt-2">
            <button
              onClick={handleOpenModal}
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2 border border-[#6A1B9A]/30 text-[#6A1B9A] hover:bg-[#6A1B9A]/10 transition cursor-pointer"
            >
              Donate Now
            </button>
          </li>
        </ul>
      </div>

      {/* --- DONATION AMOUNT MODAL --- */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[9999] p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 w-full max-w-sm shadow-2xl animate-in fade-in zoom-in duration-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Donate</h3>
            <p className="text-gray-500 text-sm mb-6">Enter the amount you would like to contribute.</p>
            
            <div className="relative mb-6">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-semibold text-lg">₹</span>
              <input
                type="number"
                autoFocus
                placeholder="0.00"
                value={donateAmount}
                onChange={(e) => setDonateAmount(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6A1B9A]/20 focus:border-[#6A1B9A] text-xl font-medium"
              />
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-3 text-gray-600 font-semibold hover:bg-gray-100 rounded-xl transition"
              >
                Cancel
              </button>
              <button 
                onClick={handleFinalPayment}
                className="flex-1 py-3 bg-[#6A1B9A] text-white font-semibold rounded-xl shadow-lg shadow-[#6A1B9A]/30 hover:bg-[#4A148C] transition active:scale-95"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}