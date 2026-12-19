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
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {CATEGORIES.map((cat, idx) => {
        const IconComp = cat.icon;
        return (
          <div
            key={idx}
            data-reveal
            data-reveal-delay={String(idx * 60)}
            className="bg-white p-4 rounded-2xl border border-slate-200 text-center transition-[translate,border-color,box-shadow] duration-200 ease-out hover:-translate-y-1 hover:border-[#84C163]/50 hover:shadow-md group cursor-pointer"
          >
            <IconComp className="w-6 h-6 text-[#84C163] mx-auto mb-2 transition-transform duration-200 group-hover:scale-[1.06]" />
            <h4 className="text-xs font-extrabold text-slate-900">
              {cat.label}
            </h4>
            <p className="text-[10px] text-slate-400 mt-0.5">{cat.desc}</p>
          </div>
        );
      })}
    </div>
  );
};
