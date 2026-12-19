import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import {
  IloveTeraturLogo,
  IloveTeraturLogoDimensions,
} from "@/shared/assets";

export const CTASection: React.FC = () => {
  return (
    <section
      id="demo"
      className="relative overflow-hidden bg-[#006aff] text-white"
    >
      <div className="site-dot-grid pointer-events-none absolute inset-0 opacity-25" />
      <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full border border-white/15" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-[#0055cc] blur-[90px]" />

      <div
        className="public-container relative py-[clamp(4.5rem,8vw,8.5rem)] text-center"
        data-reveal="fade-up"
      >
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white p-2.5 shadow-[0_16px_40px_rgba(0,0,0,0.18)]">
          <img
            src={IloveTeraturLogo}
            alt="Teratur Logo"
            width={IloveTeraturLogoDimensions.width}
            height={IloveTeraturLogoDimensions.height}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain"
          />
        </div>

        <h2 className="public-h2 mx-auto max-w-4xl text-white">
          Siap Mengatur Bisnis Anda Menjadi Lebih Baik?
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-[0.94rem] leading-relaxed text-white/75 sm:text-[1.02rem]">
          Bergabunglah bersama ribuan pengusaha lainnya yang telah berhasil
          menghemat waktu dan meningkatkan efisiensi operasional dengan
          TERATUR.
        </p>

        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Link
            to={ROUTES.AUTH.REGISTER}
            className="btn-site btn-site-light btn-site-lg"
          >
            Mulai Coba Gratis
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to={ROUTES.KONTAK}
            className="btn-site btn-site-outline-light btn-site-lg"
          >
            Hubungi Sales
          </Link>
        </div>

        <p className="mt-7 text-[0.7rem] font-medium text-white/55">
          Uji coba gratis 14 hari • Tanpa kartu kredit • Batalkan kapan saja
        </p>
      </div>
    </section>
  );
};
