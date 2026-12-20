import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";

export const BlogDetailCtaBanner: React.FC = () => {
  return (
    <div
      className="relative overflow-hidden rounded-[2rem] bg-[#0A0A0A] p-7 text-white sm:p-10"
      data-reveal="fade-up"
    >
      <div className="site-dot-grid pointer-events-none absolute inset-0 opacity-15" />
      <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#0066FF]/30 blur-[90px]" />
      <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <span className="public-eyebrow text-[#48C92B]">Coba Sekarang</span>
          <h2 className="public-h3 mt-3 max-w-xl text-white">
            Siap Menerapkan Sistem Ini di Outlet Anda?
          </h2>
          <p className="mt-3 max-w-lg text-[0.84rem] leading-relaxed text-white/60">
            Coba gratis aplikasi TERATUR POS selama 14 hari tanpa perlu kartu
            kredit.
          </p>
        </div>
        <Link
          to={ROUTES.AUTH.REGISTER}
          className="btn-site btn-site-green shrink-0"
        >
          Mulai Uji Coba Gratis
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
};
