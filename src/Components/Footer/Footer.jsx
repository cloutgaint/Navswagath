import React from "react";
import Newsletter from "./Newsletter";
import SocialLinks from "./SocialLinks";
import FooterLinks from "./FooterLinks";

export default function Footer() {
  return (
    <footer className="relative bg-[#fcfbfd] border-t border-purple-100">

      {/* Top accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-[#6A1B9A] via-[#20ad70] to-[#6A1B9A]" />

      <div className="max-w-screen-xl mx-auto px-5 sm:px-8 lg:px-10 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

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
  <div className="max-w-screen-xl mx-auto px-5 sm:px-8 lg:px-10 py-5 text-sm text-gray-600">

    <div className="flex flex-col md:flex-row items-center justify-between gap-3">

      {/* LEFT TEXT (INLINE) */}
      <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-center md:text-left">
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
          className="outline-button !min-h-0 !rounded-full !px-4 !py-2 !bg-white text-sm"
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
