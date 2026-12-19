import React from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, ArrowRight, CheckCircle2 } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";

export const InventarisHero: React.FC = () => {
  return (
    <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-[#0d1f0d] pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-[#84C163]/5 pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#84C163]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <span className="motion-hero motion-hero-1 inline-block px-4 py-1.5 rounded-full bg-[#84C163]/20 text-[#84C163] border border-[#84C163]/30 text-xs font-extrabold uppercase tracking-widest">
              📦 Manajemen Inventaris — Smart Stock
            </span>
            <h1 className="motion-hero motion-hero-2 text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
              Stok Selalu Akurat,{" "}
              <span className="text-[#84C163]">Tanpa Selisih Lagi</span>
            </h1>
            <p className="motion-hero motion-hero-3 text-slate-300 text-base sm:text-lg leading-relaxed">
              Kelola bahan baku dari input resep HPP, Auto Stock Deduction per
              transaksi, hingga peringatan Re-Order Point (ROP) otomatis. Tidak
              ada lagi kehabisan bahan mendadak atau selisih stok yang
              mencurigakan.
            </p>
            <div className="motion-hero motion-hero-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <Link
                to={ROUTES.AUTH.REGISTER}
                className="w-full sm:w-auto bg-[#84C163] hover:bg-[#72ad52] text-white font-extrabold text-sm px-7 py-4 rounded-full shadow-lg shadow-[#84C163]/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
              >
                Coba Gratis 14 Hari <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={ROUTES.KONTAK}
                className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-6 py-4 rounded-full border border-white/20 transition-all flex items-center justify-center gap-2"
              >
                Minta Demo Langsung
              </Link>
            </div>

            <div className="inline-flex items-center gap-3 bg-amber-900/30 border border-amber-600/30 rounded-2xl px-4 py-3">
              <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
              <div className="text-left">
                <p className="text-xs font-extrabold text-amber-300">
                  ⚠️ ROP ALERT — Biji Kopi Arabika
                </p>
                <p className="text-[10px] text-amber-400/80">
                  Sisa stok 45g — di bawah batas minimum. Segera pesan ulang!
                </p>
              </div>
            </div>
          </div>

          <div className="motion-hero-visual relative">
            <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=900&auto=format&fit=crop"
                alt="Manajemen Inventaris TERATUR"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute -bottom-5 right-5 bg-white rounded-2xl p-4 shadow-xl border border-slate-100 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-slate-900">
                  Stok Sinkronisasi
                </p>
                <p className="text-[10px] text-slate-400">
                  Real-time cloud sync
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
