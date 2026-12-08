import React from "react";

export default function MapEmbed() {
  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          Find Us On The Map
        </h3>
        <div className="rounded-3xl overflow-hidden shadow-lg">
          <iframe
            title="NAVSWAGATH Foundation Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.616297585611!2d78.38288127470612!3d17.432667283479663!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93e1a1a3d9d3%3A0x8d2a3e9b2e2b3d0e!2sGachibowli%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1714056476992!5m2!1sen!2sin"
            width="100%"
            height="400"
            className="border-0 w-full"
            allowFullScreen
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}