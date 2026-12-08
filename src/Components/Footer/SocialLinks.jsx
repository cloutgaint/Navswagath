import React from "react";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

const socials = [
  {
    icon: <Facebook className="w-5 h-5" />,
    label: "Facebook",
    href: "#",
    color: "text-[#1877F2] border-[#1877F2]/30 hover:bg-[#1877F2]",
  },
  {
    icon: <Instagram className="w-5 h-5" />,
    label: "Instagram",
    href: "#",
    color: "text-[#E1306C] border-[#E1306C]/30 hover:bg-[#E1306C]",
  },
  {
    icon: <Linkedin className="w-5 h-5" />,
    label: "LinkedIn",
    href: "#",
    color: "text-[#0A66C2] border-[#0A66C2]/30 hover:bg-[#0A66C2]",
  },
  {
    icon: <Twitter className="w-5 h-5" />,
    label: "X / Twitter",
    href: "#",
    color: "text-[#000000] border-[#000000]/20 hover:bg-[#000000]",
  },
];

export default function SocialLinks() {
  return (
    <div className="mt-5 flex items-center gap-3">
      {socials.map(({ icon, label, href, color }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          title={label}
          className={`w-10 h-10 grid place-items-center rounded-xl border bg-white transition-all duration-200 hover:-translate-y-1 hover:text-white ${color}`}
        >
          {icon}
        </a>
      ))}
    </div>
  );
}
