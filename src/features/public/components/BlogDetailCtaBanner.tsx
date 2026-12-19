import React from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";

export const BlogDetailCtaBanner: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-[#1E293B] rounded-3xl p-8 sm:p-10 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl border border-slate-700">
      <div className="space-y-1 text-center sm:text-left">
        <h3 className="text-xl font-extrabold">
          Siap Menerapkan Sistem Ini di Outlet Anda?
        </h3>
        <p className="text-xs text-slate-300">
          Coba gratis aplikasi TERATUR POS selama 14 hari tanpa perlu kartu
          kredit.
        </p>
      </div>
      <Link
        to={ROUTES.AUTH.REGISTER}
        className="bg-[#84C163] hover:bg-[#72ad52] text-white font-extrabold text-xs sm:text-sm py-3.5 px-6 rounded-2xl transition shadow-lg shadow-[#84C163]/30 shrink-0 whitespace-nowrap"
      >
        Mulai Uji Coba Gratis
      </Link>
    </div>
  );
};
