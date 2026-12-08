import React from "react";
// 1. Changed "./" to "../" to go up one level
// 2. Changed "Components" to "components" (lowercase)
import Navbar from "../Components/Home/Navbar";
import ContactForm from "../Components/Contact/ContactForm";
import MapEmbed from "../Components/Contact/MapEmbed";
import Footer from "../Components/Footer/Footer";

export default function Contact() {
  return (
    <div className="font-sans text-gray-800 overflow-x-hidden">
      <Navbar />
      <ContactForm />
      <MapEmbed />
      <Footer />
    </div>
  );
}