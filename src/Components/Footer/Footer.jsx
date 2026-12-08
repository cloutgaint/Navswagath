import React from "react";
import Newsletter from "./Newsletter";
import SocialLinks from "./SocialLinks";
import FooterLinks from "./FooterLinks";

export default function Footer() {
  return (
    <footer className="relative bg-white border-t">
      
      {/* Top accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-[#a6dd41] via-[#27c596] to-[#19fc05]" />

      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-4">
          
          {/* Col 1 */}
          <div>
            <Newsletter />
            <SocialLinks />
          </div>

          {/* Cols 2-4 */}
          <FooterLinks />
        </div>
      </div>

      {/* ✅ Bottom Bar */}
    <div className="w-full border-t border-gray-200">
  <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-sm text-gray-600">
    
    <div className="flex flex-col md:flex-row items-center justify-between gap-3">

      {/* LEFT TEXT (INLINE) */}
      <div className="flex flex-wrap items-center gap-2 text-left">
        <span className="text-[#6A1B9A] font-bold">
          © {new Date().getFullYear()} Navswagath Ability Foundation.
        </span>

        <span className="font-bold">
          | All rights reserved.
        </span>

        <span className="hidden md:inline text-gray-400">|</span>

        <span className="text-xs md:text-sm font-medium">
          Developed by{" "}
          <span className="text-[#6A1B9A] font-bold">
            Gaint Clout Technologies
          </span>
        </span>
      </div>

      {/* RIGHT BUTTON */}
      <div className="w-full md:w-auto flex justify-center md:justify-end">
        <a
          href="#top"
          className="inline-flex items-center gap-1 bg-[#6A1B9A] border-2 border-green-400 rounded-full text-white px-4 py-2 text-sm font-bold hover:text-[#45ff45] transition-all"
        >
          ↑ Back to top
        </a>
      </div>

    </div>
  </div>
</div>
    </footer>
  );
}