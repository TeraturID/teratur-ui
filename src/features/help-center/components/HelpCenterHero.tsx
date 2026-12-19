import React from "react";
import { LifeBuoy, Search } from "lucide-react";
import { Input } from "antd";

interface HelpCenterHeroProps {
  search: string;
  onSearchChange: (value: string) => void;
}

export const HelpCenterHero: React.FC<HelpCenterHeroProps> = ({
  search,
  onSearchChange,
}) => {
  return (
    <div className="bg-gradient-to-r from-[#1E293B] via-[#0F172A] to-[#337DBC] text-white p-8 rounded-3xl shadow-lg border border-slate-700 text-center relative overflow-hidden">
      <div className="max-w-2xl mx-auto space-y-3 relative z-10">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1 rounded-full bg-[#84C163]/20 text-[#84C163] border border-[#84C163]/30">
          <LifeBuoy className="w-3.5 h-3.5" /> TERATUR Support Center
        </span>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
          Ada yang Bisa Kami Bantu?
        </h1>
        <p className="text-xs sm:text-sm text-slate-300">
          Cari jawaban cepat seputar fitur kasir, manajemen stok, laporan toko,
          atau hubungi tim customer service kami.
        </p>

        <div className="pt-2 max-w-xl mx-auto">
          <Input
            prefix={<Search className="w-4 h-4 text-[#94A3B8]" />}
            placeholder="Ketik pertanyaan atau kata kunci bantuan (contoh: QRIS, Stok Opname, Reorder)..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="rounded-2xl py-2.5 px-4 text-xs border-none shadow-xl"
            allowClear
          />
        </div>
      </div>
    </div>
  );
};
