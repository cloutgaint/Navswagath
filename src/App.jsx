import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Home    from "./pages/Home.jsx";
import About   from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Program from "./pages/program.jsx";
import Gallery from "./pages/Gallery.jsx";

function App() {
  return (
    <Routes>
      <Route path="/"        element={<Home />}    />
      <Route path="/home"    element={<Home />}    />
      <Route path="/about"   element={<About />}   />
      <Route path="/contact" element={<Contact />} />
      <Route path="/program" element={<Program />} />
      <Route path="/gallery" element={<Gallery />} />
      {/* Catch-all: redirect unknown paths to home */}
      <Route path="*"        element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;