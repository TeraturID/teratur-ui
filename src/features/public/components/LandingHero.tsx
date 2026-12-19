import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";

export const LandingHero: React.FC = () => {
  return (
    <section className="bg-linear-to-br from-emerald-50/70 via-sky-50/40 to-emerald-50/50 rounded-2xl sm:rounded-3xl lg:rounded-[2.5rem] p-4 sm:p-8 lg:p-12 relative overflow-hidden border border-emerald-100/80 shadow-sm mt-2 sm:mt-10">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#84C163]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-sky-200/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="flex flex-col-reverse lg:grid lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center pt-2 pb-6 sm:pb-10 relative z-10">
        <div className="lg:col-span-6 w-full space-y-4 sm:space-y-6 text-center lg:text-left">
          <h1 className="motion-hero motion-hero-1 text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.18]">
            Kelola Bisnis & <br className="hidden sm:block" />
            Stok Kasir Lebih <br className="hidden sm:block" />
            <span className="text-[#84C163]">Teratur!</span>
          </h1>

          <p className="motion-hero motion-hero-2 text-xs sm:text-sm md:text-base text-slate-600 font-medium leading-relaxed max-w-xl mx-auto lg:mx-0">
            Otomatisasi resep HPP, pemotongan stok bahan baku per-gram real-time
            (Auto Deduction), Just In Time replenishment, hingga pencatatan Food
            Waste dalam satu sistem terpadu.
          </p>

          <ul className="motion-hero motion-hero-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-left max-w-lg mx-auto lg:mx-0">
            {[
              "Auto Stock Deduction per gram",
              "HPP & margin otomatis",
              "Laporan keuangan real-time",
              "Multi-outlet & role kasir",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-slate-700"
              >
                <CheckCircle2 className="w-4 h-4 text-[#84C163] shrink-0" />
                {item}
              </li>
            ))}
          </ul>

          <div className="motion-hero motion-hero-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2.5 sm:gap-3 pt-2">
            <Link
              to="/#simulasi"
              className="bg-[#84C163] hover:bg-[#72ad52] text-white font-semibold text-xs sm:text-sm px-5 py-3.5 rounded-full shadow-md shadow-[#84C163]/25 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#84C163]/30 w-full sm:w-auto text-center active:scale-95"
            >
              Coba Simulator Kasir
            </Link>
            <a
              href="#video-tutorial-section"
              className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-800 font-semibold text-xs sm:text-sm px-4.5 py-3.5 rounded-full border border-slate-200 transition-colors flex items-center justify-center gap-2 shadow-xs group"
            >
              <span>Lihat Video Panduan</span>
            </a>
            <Link
              to={ROUTES.AUTH.REGISTER}
              className="w-full sm:w-auto bg-white/70 hover:bg-white text-slate-700 font-semibold text-xs sm:text-sm px-4.5 py-3.5 rounded-full border border-slate-200/80 transition-colors flex items-center justify-center gap-2 shadow-xs"
            >
              <span>Daftar Akun</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#84C163]" />
            </Link>
          </div>

          <p className="motion-hero motion-hero-5 text-[10px] sm:text-xs text-slate-500 font-medium">
            Uji coba gratis 14 hari • Tanpa kartu kredit • Batalkan kapan saja
          </p>
        </div>

        <div className="motion-hero-visual lg:col-span-6 relative w-full flex justify-center items-center">
          <div className="absolute inset-6 bg-[#84C163]/15 blur-3xl rounded-full pointer-events-none" />
        </div>
      </div>
    </section>
  );
};

