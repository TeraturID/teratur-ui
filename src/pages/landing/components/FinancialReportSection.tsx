import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MoveRight } from "lucide-react";
import { ROUTES } from "../../../router/routes";

const FinancialReportSection: React.FC = () => {
  return (
    <section id="laporan" className="py-10 sm:py-16 border-t border-slate-100">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
        {/* Image Box Fluid */}
        <div className="lg:col-span-5 relative w-full" data-aos="fade-up">
          <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-100 shadow-md aspect-[4/3] sm:aspect-video lg:aspect-[4/5]">
            <img
              src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800&auto=format&fit=crop"
              alt="Manajemen Keuangan Outlet"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute bottom-4 left-4 rounded-xl bg-slate-900/80 backdrop-blur-md px-3.5 py-2 text-xs font-semibold text-white">
            Kelola usaha Anda dengan Teratur.Id
          </div>
        </div>

        {/* Content Fluid */}
        <div
          className="lg:col-span-7 space-y-4 lg:pl-4 text-center lg:text-left"
          data-aos="fade-up"
        >
          <span className="text-lg font-extrabold text-[#84C163] uppercase tracking-wider  px-2.5 py-1 rounded-md inline-block">
            TERATUR POINT OF SALE
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Kelola Operasional <br />
            Bisnis Dengan <br />
            <span className="text-[#84C163]">Teratur!</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xl mx-auto lg:mx-0">
            Integrasi penuh dari pembukuan kasir per-shift, diferensiasi
            pembayaran (QRIS vs Tunai), hingga pencatatan Just In Time dan Food
            Waste management system. Pantau marjin profit bersih tanpa perlu
            rekap nota manual lagi.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
            <Link
              to={ROUTES.AUTH.REGISTER}
              className="w-full sm:w-auto bg-slate-900 hover:bg-[#84C163] text-white font-bold text-xs sm:text-sm px-7 py-3.5 rounded-full flex items-center justify-center space-x-2 transition-all shadow-md active:scale-95"
            >
              <span>Mulai Pakai Teratur.Id</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to={ROUTES.KONTAK}
              className="w-full sm:w-auto  hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-full  transition-colors flex items-center justify-center gap-2"
            >
              <MoveRight className="w-4 h-4 text-[#84C163]" />
              <span>Pelajari Lebih Lanjut </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinancialReportSection;
