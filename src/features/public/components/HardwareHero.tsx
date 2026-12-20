import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import { HARDWARE_ITEMS } from "@/features/public/data/hardwareItems";

export const HardwareHero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#0A0A0A] text-white">
      <div className="site-dot-grid pointer-events-none absolute inset-0 opacity-15" />
      <div className="pointer-events-none absolute -right-20 top-0 h-[28rem] w-[28rem] rounded-full bg-[#0066FF]/25 blur-[130px]" />

      <div className="public-container relative grid gap-10 pb-16 pt-[8.5rem] sm:pb-20 sm:pt-[9.5rem] lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-24">
        <div className="lg:col-span-7">
          <span className="motion-hero motion-hero-1 inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 public-eyebrow text-[#48C92B]">
            Perangkat Kasir Resmi
          </span>
          <h1 className="motion-hero motion-hero-2 public-h1-page mt-5 max-w-3xl text-white">
            Hardware Pilihan untuk{" "}
            <span className="block text-[#48C92B]">
              Performa Kasir Maksimal
            </span>
          </h1>
          <p className="motion-hero motion-hero-3 mt-5 max-w-xl text-[0.94rem] leading-relaxed text-white/65 sm:text-[1rem]">
            Semua perangkat keras telah diuji dan terintegrasi 100% Plug &amp;
            Play dengan aplikasi TERATUR POS.
          </p>
          <div className="motion-hero motion-hero-4 mt-7">
            <Link to={ROUTES.KONTAK} className="btn-site btn-site-primary">
              Konsultasi Perangkat
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="motion-hero-visual lg:col-span-5">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-3">
            <div className="grid grid-cols-2 gap-2">
              {HARDWARE_ITEMS.map((item) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={item.name}
                    className="flex flex-col justify-between rounded-[1.3rem] border border-white/10 bg-white/[0.05] p-4 sm:p-5"
                  >
                    <IconComp className="h-6 w-6 text-[#48C92B]" />
                    <div className="mt-8">
                      <p className="text-[0.62rem] uppercase tracking-[0.14em] text-white/40">
                        {item.category}
                      </p>
                      <p className="mt-1 text-[0.78rem] font-semibold leading-snug text-white">
                        {item.name}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
