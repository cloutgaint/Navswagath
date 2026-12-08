import React, { useState } from "react";
import { displayRazorpay } from "../../utils/razorPayHandler";
import img from "../../assets/bg-left.jpeg";
export default function ProgramsCTA() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [donateAmount, setDonateAmount] = useState("");

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleFinalPayment = () => {
    if (!donateAmount || donateAmount <= 0) {
      alert("Please enter a valid amount to continue.");
      return;
    }

    setIsModalOpen(false);
    displayRazorpay(Number(donateAmount));
    setDonateAmount("");
  };

  return (
    <section className="relative py-20 text-center text-white overflow-hidden">

      {/* ✅ Background Image (light visible) */}
      <div className="absolute inset-0">
        <img
          src={img}
          alt="background"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      {/* ✅ Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900 via-purple-800 to-purple-900 opacity-90"></div>

      {/* Content */}
      <div className="relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold">
          Be Part of the Change
        </h2>

        <p className="mt-3 text-gray-200 max-w-xl mx-auto">
          Support our mission by volunteering or donating today and help us create a better future for those in need.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">

          {/* Donate Button */}
          <button
            type="button"
            onClick={handleOpenModal}
            className="bg-green-500 px-8 py-3 rounded-xl font-semibold shadow-lg hover:bg-green-600 hover:scale-105 transition"
          >
            Donate Now
          </button>

          {/* Volunteer Button */}
          <a
            href="https://forms.gle/YOUR_GOOGLE_FORM_LINK"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-purple-900 transition"
          >
            Volunteer
          </a>

        </div>
      </div>

      {/* ✅ DONATION MODAL (center fixed) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[99999] grid place-items-center bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 w-full max-w-sm shadow-2xl">
            
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Donate
            </h3>

            <p className="text-gray-500 text-sm mb-6">
              Enter the amount you would like to contribute.
            </p>

            <div className="relative mb-6">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 font-semibold text-lg">
                ₹
              </span>

              <input
                type="number"
                autoFocus
                placeholder="0.00"
                value={donateAmount}
                onChange={(e) => setDonateAmount(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl 
                focus:outline-none focus:ring-2 focus:ring-[#6A1B9A]/20 focus:border-[#6A1B9A] 
                text-xl font-medium text-black placeholder-gray-400 caret-[#6A1B9A]"
              />
            </div>

            <div className="flex gap-2 mb-6 justify-center">
              {[100, 500, 1000].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setDonateAmount(amt)}
                  className="px-4 py-2 bg-gray-100 text-gray-800 rounded-lg hover:bg-[#6A1B9A] hover:text-white transition"
                >
                  ₹{amt}
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-3 text-gray-700 font-semibold hover:bg-gray-100 rounded-xl transition"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleFinalPayment}
                className="flex-1 py-3 bg-[#6A1B9A] text-white font-semibold rounded-xl shadow-lg hover:bg-[#4A148C] transition"
              >
                Continue
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}