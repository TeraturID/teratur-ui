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
    <div className="pt-10 text-center sm:pt-14" data-reveal="fade-up">
      <span className="public-eyebrow text-[#0066FF]">
        Pusat Bantuan &amp; FAQ
      </span>
      <h1 className="public-h1-page mx-auto mt-5 max-w-4xl">
        Bagaimana Kami Bisa{" "}
        <span className="block text-[#0066FF] sm:inline">
          Membantu Anda?
        </span>
      </h1>
      <p className="public-lead mx-auto mt-5 max-w-xl">
        Cari panduan penggunaan, solusi kendala, atau pertanyaan umum tentang
        aplikasi TERATUR.
      </p>

      <div className="relative mx-auto mt-8 max-w-2xl">
        <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#A3A3A3]" />
        <input
          type="text"
          placeholder="Cari pertanyaan (contoh: offline, ROP, printer, QRIS)..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full rounded-[1.1rem] border border-[#0A0A0A]/10 bg-white py-4 pl-[3.15rem] pr-5 text-[0.9rem] text-[#0A0A0A] shadow-[0_18px_50px_rgba(10, 10, 10,0.07)] outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[#A3A3A3] focus:border-[#0066FF] focus:ring-4 focus:ring-[#0066FF]/10"
        />
      </div>
    </div>
  );
};
