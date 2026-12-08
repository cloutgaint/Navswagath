import React from "react";
import Navbar from "../Components/Home/Navbar"; 
import Footer from "../Components/Footer/Footer";

// ✅ Import new sections
import ProgramsHero from "../Components/Programs/ProgramsHero";
import ProgramsList from "../Components/Programs/ProgramsList";
import Impact from "../Components/Programs/Impact";
import ProgramsCTA from "../Components/Programs/ProgramsCTA";

export default function Program() {
  return (
    <div className="font-sans text-gray-800 overflow-x-hidden">
      
      <Navbar /> 

      {/* ✅ New Programs Page Structure */}
      <ProgramsHero />
      <ProgramsList />
      <Impact />
      <ProgramsCTA />

      <Footer />
    </div>
  );
}