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
    <section className="relative py-24 px-5 text-center text-white overflow-hidden">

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
      <div className="relative z-10 max-w-3xl mx-auto">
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
            className="accent-button px-8"
          >
            Donate Now
          </button>

          {/* Volunteer Button */}
          <a
            href="https://forms.gle/YOUR_GOOGLE_FORM_LINK"
            target="_blank"
            rel="noopener noreferrer"
            className="outline-button !border-white/70 !bg-transparent !text-white px-8 hover:!bg-white hover:!text-purple-900"
          >
            Volunteer
          </a>

        </div>
      </div>

      {/* ✅ DONATION MODAL (center fixed) */}
      {isModalOpen && (
        <div className="modal-backdrop fixed inset-0 z-[99999] grid place-items-center bg-[#160a1d]/70 backdrop-blur-sm p-4">
          <div className="modal-panel bg-white rounded-3xl p-7 sm:p-8 w-full max-w-sm shadow-2xl" role="dialog" aria-modal="true" aria-labelledby="home-donation-title">
            
            <h3 id="home-donation-title" className="text-2xl font-bold text-gray-900 mb-2">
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
                min="1"
                inputMode="decimal"
                aria-label="Donation amount in rupees"
                className="form-control pl-10 text-xl font-medium"
              />
            </div>

            <div className="flex gap-2 mb-6 justify-center">
              {[100, 500, 1000].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setDonateAmount(amt)}
                  className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 font-semibold text-gray-800 hover:border-[#6A1B9A] hover:bg-purple-50 hover:text-[#6A1B9A] transition"
                >
                  ₹{amt}
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="outline-button flex-1"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleFinalPayment}
                className="brand-button flex-1"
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
