import React, { useState } from "react";
// Use ../ to go up to src, then into components (lowercase)
import Navbar from "../Components/Home/Navbar";
import Hero from "../Components/Home/Hero";
import About from "../Components/Home/About";
import Programs from "../Components/Home/Programs";
import Footer from "../Components/Footer/Footer";
import Impact from "../Components/Home/Impact";
import CTA from "../Components/Home/CTA";
import FocusAreas from "../Components/Home/FocusAreas";

export default function Home() {
  // Adding state so your Mobile Menu works!
  const [open, setOpen] = useState(false);

  return (
    <div className="font-sans text-gray-800 overflow-x-hidden">
      <Navbar open={open} setOpen={setOpen} />
      <Hero />
      <About />
      <Programs />
      <FocusAreas />
      <Impact />
      <CTA />
      <Footer />
    </div>
  );
}