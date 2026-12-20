import React from "react";
import { BookOpen, HelpCircle, ShieldCheck, Zap } from "lucide-react";

const CATEGORIES = [
  { icon: Zap, label: "Panduan Cepat", desc: "Mulai dari awal" },
  { icon: BookOpen, label: "Resep & Stok", desc: "Setting bahan baku" },
  { icon: ShieldCheck, label: "Keamanan Data", desc: "Enkripsi cloud" },
  { icon: HelpCircle, label: "Hardware Kasir", desc: "Printer & Scanner" },
];

export const BantuanCategoryCards: React.FC = () => {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {CATEGORIES.map((cat, idx) => {
        const IconComp = cat.icon;
        return (
          <div
            key={cat.label}
            data-reveal="fade-up"
            data-reveal-delay={String(idx * 60)}
            className="group rounded-[1.35rem] border border-[#0A0A0A]/10 bg-[#F6F6F6] p-4 transition-[transform,border-color,background-color,box-shadow] duration-500 hover:-translate-y-1 hover:border-[#0A0A0A]/20 hover:bg-white hover:shadow-[0_20px_50px_rgba(10, 10, 10,0.07)] sm:p-5"
          >
            <span className="site-icon-tile transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105">
              <IconComp className="h-5 w-5" />
            </span>
            <h2 className="mt-5 font-display text-[0.95rem] font-semibold leading-tight text-[#0A0A0A]">
              {cat.label}
            </h2>
            <p className="mt-1 text-[0.72rem] text-[#525252]">{cat.desc}</p>
          </div>
        );
      })}
    </div>
  );
};
