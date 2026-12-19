import React from "react";
import { Search } from "lucide-react";

interface BantuanHeaderProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export const BantuanHeader: React.FC<BantuanHeaderProps> = ({
  searchTerm,
  onSearchChange,
}) => {
  return (
    <div className="text-center space-y-4" data-reveal="fade-up">
      <span className="inline-block px-4 py-1.5 rounded-full bg-[#84C163]/15 text-[#84C163] border border-[#84C163]/30 text-xs font-extrabold uppercase tracking-wider">
        ❓ Pusat Bantuan &amp; FAQ
      </span>
      <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
        Bagaimana Kami Bisa Membantu Anda?
      </h1>
      <p className="text-slate-600 text-base sm:text-lg">
        Cari panduan penggunaan, solusi kendala, atau pertanyaan umum tentang
        aplikasi TERATUR.
      </p>

      <div className="relative max-w-xl mx-auto pt-4">
        <Search className="w-5 h-5 absolute left-4 top-7 text-slate-400" />
        <input
          type="text"
          placeholder="Cari pertanyaan (contoh: offline, ROP, printer, QRIS)..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl shadow-lg text-sm outline-none focus:border-[#84C163] focus:ring-2 focus:ring-[#84C163]/20 transition-[border-color,box-shadow,background-color] duration-200"
        />
      </div>
    </div>
  );
};
