import React from "react";
import Navbar from "../Components/Home/Navbar";
import GalleryGrid from "../Components/Gallery/GalleryGrid";
import Footer from "../Components/Footer/Footer";

export default function Gallery() {
  return (
    <div className="font-sans text-gray-800 overflow-x-hidden">
      <Navbar />
      <GalleryGrid />
      <Footer />
    </div>
  );
}