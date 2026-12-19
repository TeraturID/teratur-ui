import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Compass, Home } from "lucide-react";
import { PublicLayout } from "@/app/layouts/PublicLayout";
import { Seo } from "@/shared/ui/Seo";
import { ROUTES } from "@/shared/constants/routes";

export const NotFoundPage: React.FC = () => {
  return (
    <PublicLayout>
      <Seo
        title="Halaman Tidak Ditemukan"
        description="Halaman yang Anda cari tidak tersedia. Kembali ke beranda atau jelajahi halaman utama Teratur.Id."
        noIndex
      />

      <div className="py-16 sm:py-24 max-w-3xl mx-auto text-center">
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-[#84C163]/15 text-[#84C163] flex items-center justify-center mx-auto mb-6 border border-[#84C163]/25">
          <Compass className="w-10 h-10 sm:w-12 sm:h-12" />
        </div>

        <span className="inline-block px-4 py-1.5 rounded-full bg-slate-100 text-slate-500 text-xs font-extrabold uppercase tracking-widest mb-4">
          Error 404
        </span>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight mb-4">
          Halaman Tidak Ditemukan
        </h1>
        <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-xl mx-auto mb-8">
          Sepertinya halaman yang Anda tuju sudah dipindahkan atau tidak pernah
          ada. Mari kembali ke jalur yang teratur.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to={ROUTES.LANDING}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#84C163] hover:bg-[#72ad52] text-white font-bold text-sm px-6 py-3.5 rounded-full transition-colors shadow-md shadow-[#84C163]/25"
          >
            <Home className="w-4 h-4" /> Kembali ke Beranda
          </Link>
          <Link
            to={ROUTES.BANTUAN}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm px-6 py-3.5 rounded-full border border-slate-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#84C163]" /> Pusat Bantuan
          </Link>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold">
          {[
            { label: "POS", to: ROUTES.POS },
            { label: "Inventaris", to: ROUTES.INVENTARIS },
            { label: "Hardware", to: ROUTES.HARDWARE },
            { label: "Blog", to: ROUTES.BLOG },
            { label: "Kontak", to: ROUTES.KONTAK },
          ].map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-600 hover:text-[#84C163] hover:border-[#84C163]/40 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </PublicLayout>
  );
};

