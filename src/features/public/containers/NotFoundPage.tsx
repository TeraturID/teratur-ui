import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Compass, Home } from "lucide-react";
import { PublicLayout } from "@/app/layouts/PublicLayout";
import { Seo } from "@/shared/ui/Seo";
import { ROUTES } from "@/shared/constants/routes";

const QUICK_LINKS = [
  { label: "POS", to: ROUTES.POS },
  { label: "Inventaris", to: ROUTES.INVENTARIS },
  { label: "Hardware", to: ROUTES.HARDWARE },
  { label: "Blog", to: ROUTES.BLOG },
  { label: "Kontak", to: ROUTES.KONTAK },
];

export const NotFoundPage: React.FC = () => {
  return (
    <PublicLayout>
      <Seo
        title="Halaman Tidak Ditemukan"
        description="Halaman yang Anda cari tidak tersedia. Kembali ke beranda atau jelajahi halaman utama Teratur.Id."
        noIndex
      />

      <section className="relative overflow-hidden bg-[#F6F6F6]">
        <div className="site-dot-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="public-container relative flex min-h-[78vh] flex-col items-center justify-center py-[clamp(5rem,10vw,8rem)] text-center">
          <div className="relative" data-reveal="zoom">
            <span className="public-display block text-[7rem] leading-none text-[#0A0A0A]/[0.07] sm:text-[10rem]">
              404
            </span>
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-[1.25rem] bg-[#0066FF] text-white shadow-[0_18px_40px_rgba(0, 102, 255,0.28)] sm:h-20 sm:w-20">
                <Compass className="h-8 w-8 sm:h-10 sm:w-10" />
              </span>
            </span>
          </div>

          <span className="mt-4 rounded-full border border-[#0A0A0A]/10 bg-white px-3.5 py-1 public-eyebrow text-[#0066FF]">
            Error 404
          </span>
          <h1 className="public-h2 mt-4" data-reveal="fade-up">
            Halaman Tidak Ditemukan
          </h1>
          <p className="public-lead mx-auto mt-4 max-w-xl" data-reveal="fade-up">
            Sepertinya halaman yang Anda tuju sudah dipindahkan atau tidak
            pernah ada. Mari kembali ke jalur yang teratur.
          </p>

          <div
            className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center"
            data-reveal="fade-up"
          >
            <Link
              to={ROUTES.LANDING}
              className="btn-site btn-site-primary"
            >
              <Home className="h-4 w-4" /> Kembali ke Beranda
            </Link>
            <Link
              to={ROUTES.BANTUAN}
              className="btn-site btn-site-outline-dark"
            >
              <ArrowLeft className="h-4 w-4" /> Pusat Bantuan
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {QUICK_LINKS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="rounded-full border border-[#0A0A0A]/10 bg-white px-4 py-2 text-[0.72rem] font-semibold text-[#525252] transition-[border-color,color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#0066FF]/30 hover:text-[#0066FF]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
