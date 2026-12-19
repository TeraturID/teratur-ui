import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";

export const PosHero: React.FC = () => {
  return (
    <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-[#1a2a1a] pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-[#84C163]/5 pointer-events-none" />
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#84C163]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <span className="motion-hero motion-hero-1 inline-block px-4 py-1.5 rounded-full bg-[#84C163]/20 text-[#84C163] border border-[#84C163]/30 text-xs font-extrabold uppercase tracking-widest">
              ⚡ Point of Sale — Kasir Pintar
            </span>
            <h1 className="motion-hero motion-hero-2 text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
              Kasir Secepat Kilat,{" "}
              <span className="text-[#84C163]">Tanpa Error Manual</span>
            </h1>
            <p className="motion-hero motion-hero-3 text-slate-300 text-base sm:text-lg leading-relaxed">
              Sistem POS TERATUR dirancang untuk kecepatan dan akurasi. Dari
              transaksi multi-payment, manajemen shift kasir, hingga cetak struk
              thermal — semua dalam antarmuka yang intuitif dan responsive.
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

            <div className="flex items-center justify-center lg:justify-start gap-3 pt-2">
              <div className="flex -space-x-2">
                {["A", "B", "C", "D"].map((l, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-[#84C163]/20 border-2 border-slate-800 flex items-center justify-center text-[10px] font-bold text-[#84C163]"
                  >
                    {l}
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-400">
                <strong className="text-white">1.500+</strong> outlet aktif
                menggunakan POS TERATUR
              </p>
            </div>
          </div>

          <div className="motion-hero-visual relative">
            <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1556742049-0a6796d7c762?q=80&w=900&auto=format&fit=crop"
                alt="POS Kasir TERATUR"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-5 bg-white rounded-2xl p-4 shadow-xl border border-slate-100 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#84C163]/10 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-[#84C163]" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-slate-900">
                  Transaksi Berhasil ✅
                </p>
                <p className="text-[10px] text-slate-400">
                  Stok otomatis terpotong
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
