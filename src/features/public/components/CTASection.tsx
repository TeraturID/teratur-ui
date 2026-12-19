import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import { IloveTeraturLogo } from "@/shared/assets";

export const CTASection: React.FC = () => {
  return (
    <section
      id="demo"
      className="py-20 bg-slate-900 relative overflow-hidden text-white rounded-4xl"
    >
      {/* Background radial effects */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#84C163]/10 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-[#337DBC]/10 blur-3xl"></div>

      {/* Grid Pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-size-[40px_40px]"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center" data-reveal>
        {/* Sparkles Icon */}
        <div className="inline-flex items-center justify-center p-2.5 bg-white rounded-2xl border border-white/10 mb-6 backdrop-blur-sm shadow-inner transition-transform duration-300 ease-out hover:scale-[1.03]">
          {/* logo teratur */}
          <div className="w-12 h-12 flex items-center justify-center">
            <img
              src={IloveTeraturLogo}
              alt="Teratur Logo"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight mb-4">
          Siap Mengatur Bisnis Anda Menjadi Lebih Baik?
        </h2>

        {/* Description */}
        <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
          Bergabunglah bersama ribuan pengusaha lainnya yang telah berhasil
          menghemat waktu dan meningkatkan efisiensi operasional dengan TERATUR.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to={ROUTES.AUTH.REGISTER}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-[#84C163] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#84C163]/20 transition-all duration-200 hover:-translate-y-1 hover:shadow-[#84C163]/40 active:scale-[0.98]"
          >
            Mulai Coba Gratis <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to={ROUTES.KONTAK}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-700 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-sm transition-all duration-200 hover:bg-white/10 hover:border-slate-600 hover:-translate-y-1 active:scale-[0.98]"
          >
            Hubungi Sales
          </Link>
        </div>

        {/* Extra info */}
        <p className="mt-6 text-xs text-slate-500">
          Uji coba gratis 14 hari • Tanpa kartu kredit • Batalkan kapan saja
        </p>
      </div>
    </section>
  );
};

