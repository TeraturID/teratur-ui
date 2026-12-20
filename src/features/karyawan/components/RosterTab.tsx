import React from "react";
import { Calendar } from "lucide-react";

export const RosterTab: React.FC = () => (
  <div className="bg-white p-6 sm:p-10 rounded-2xl border border-[#E2E2E2]/80 shadow-xs flex flex-col items-center text-center gap-3">
    <span className="p-3 rounded-2xl bg-[#EBF3FF] text-[#0066FF]">
      <Calendar className="w-6 h-6" />
    </span>
    <h3 className="text-base font-bold text-[#0A0A0A]">
      Jadwal Kerja (Roster) Belum Tersedia
    </h3>
    <p className="text-xs sm:text-sm text-[#525252] max-w-md">
      Fitur penjadwalan shift mingguan belum tersedia di server (Phase 2).
      Pengaturan jadwal kerja belum dapat disimpan dari halaman ini.
    </p>
  </div>
);
