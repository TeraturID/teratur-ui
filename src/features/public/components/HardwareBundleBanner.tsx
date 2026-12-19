import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";

export const HardwareBundleBanner: React.FC = () => {
  return (
    <section className="bg-white pb-[clamp(4rem,7vw,7rem)]">
      <div className="public-container">
        <div
          data-reveal="fade-up"
          className="relative overflow-hidden rounded-[2rem] bg-[#030303] px-7 py-10 text-white sm:px-12 sm:py-12"
        >
          <div className="site-dot-grid pointer-events-none absolute inset-0 opacity-15" />
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#84c163]/20 blur-[100px]" />
          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <span className="inline-flex rounded-full bg-[#84c163] px-3.5 py-1 text-[0.66rem] font-bold uppercase tracking-wider text-[#030303]">
                Paket Bundle Kasir Lengkap
              </span>
              <h2 className="public-h2 mt-4 max-w-2xl text-white">
                Hemat hingga Rp 500.000 untuk Starter Pack!
              </h2>
              <p className="mt-3 max-w-xl text-[0.9rem] leading-relaxed text-white/60">
                Dapatkan Printer Thermal + Tablet Stand + Cash Drawer +
                Langganan TERATUR POS 1 Tahun sekaligus.
              </p>
            </div>
            <div className="lg:col-span-4 lg:justify-self-end">
              <Link to={ROUTES.KONTAK} className="btn-site btn-site-green">
                Konsultasi Bundle Kasir
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
