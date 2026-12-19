import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { PublicLayout } from "@/app/layouts/PublicLayout";
import { Seo } from "@/shared/ui/Seo";
import { ROUTES } from "@/shared/constants/routes";
import { HARDWARE_ITEMS } from "@/features/public/data/hardwareItems";

export const HardwarePage: React.FC = () => {
  return (
    <PublicLayout>
      <Seo
        title="Hardware POS & Perangkat Kasir"
        description="Printer thermal, stand tablet, barcode scanner, dan cash drawer yang terintegrasi plug and play dengan aplikasi kasir Teratur.Id."
        path={ROUTES.HARDWARE}
      />
      <div className="pt-28 pb-20 bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto" data-reveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#84C163]/15 text-[#84C163] border border-[#84C163]/30 text-xs font-extrabold uppercase tracking-wider">
              🖥️ Perangkat Kasir Resmi
            </span>
            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
              Hardware Pilihan untuk Performa Kasir Maksimal
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Semua perangkat keras telah diuji dan terintegrasi 100% Plug &amp;
              Play dengan aplikasi TERATUR POS.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {HARDWARE_ITEMS.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  data-reveal
                  data-reveal-delay={String((idx % 2) * 80)}
                  className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-[translate,box-shadow,border-color] duration-300 ease-out flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-14 h-14 rounded-2xl bg-[#84C163]/15 text-[#84C163] flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                        <IconComp className="w-7 h-7" />
                      </div>
                      <span className="px-3 py-1 bg-emerald-50 text-[#84C163] text-xs font-bold rounded-full border border-emerald-200">
                        {item.tag}
                      </span>
                    </div>

                    <div>
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        {item.category}
                      </span>
                      <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                        {item.name}
                      </h3>
                      <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      {item.features.map((feat, fIdx) => (
                        <div
                          key={fIdx}
                          className="flex items-center gap-2 text-xs font-medium text-slate-700"
                        >
                          <Check className="w-4 h-4 text-[#84C163]" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-slate-400 font-medium">
                        Harga Resmi
                      </span>
                      <div className="text-xl sm:text-2xl font-black text-slate-900">
                        {item.price}
                      </div>
                    </div>
                    <Link
                      to={ROUTES.KONTAK}
                      className="bg-[#84C163] hover:bg-[#72ad52] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition shadow-md shadow-[#84C163]/20 flex items-center gap-2"
                    >
                      Pesan Hardware <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            className="bg-gradient-to-r from-slate-900 via-slate-800 to-[#1E293B] rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl border border-slate-700"
            data-reveal
          >
            <div className="space-y-2 text-center md:text-left">
              <span className="bg-[#84C163] text-white font-extrabold text-xs px-3.5 py-1 rounded-full uppercase tracking-wider">
                Paket Bundle Kasir Lengkap
              </span>
              <h3 className="text-2xl sm:text-3xl font-black">
                Hemat hingga Rp 500.000 untuk Starter Pack!
              </h3>
              <p className="text-slate-300 text-sm max-w-xl">
                Dapatkan Printer Thermal + Tablet Stand + Cash Drawer +
                Langganan TERATUR POS 1 Tahun sekaligus.
              </p>
            </div>
            <Link
              to={ROUTES.KONTAK}
              className="bg-[#84C163] hover:bg-[#72ad52] text-white font-extrabold text-sm py-4 px-8 rounded-2xl transition shadow-lg shadow-[#84C163]/30 shrink-0"
            >
              Konsultasi Bundle Kasir
            </Link>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
};
