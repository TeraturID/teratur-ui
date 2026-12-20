import React from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, ArrowRight, CheckCircle2 } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import { buildUnsplashSrcSet } from "@/shared/lib/image";
import { LazyImage } from "@/shared/ui/LazyImage";

const INVENTORY_HERO_IMAGE =
  "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1000&auto=format&fit=crop";

export const InventarisHero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#0A0A0A] text-white">
      <div className="site-dot-grid pointer-events-none absolute inset-0 opacity-15" />
      <div className="pointer-events-none absolute -left-24 top-10 h-[30rem] w-[30rem] rounded-full bg-[#48C92B]/15 blur-[130px]" />

      <div className="public-container relative grid gap-10 pb-16 pt-[8.5rem] sm:pb-20 sm:pt-[9.5rem] lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-24">
        <div className="lg:col-span-7">
          <span className="motion-hero motion-hero-1 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 public-eyebrow text-[#48C92B]">
            Manajemen Inventaris — Smart Stock
          </span>
          <h1 className="motion-hero motion-hero-2 public-h1-page mt-5 max-w-3xl text-white">
            Stok Selalu Akurat,{" "}
            <span className="block text-[#48C92B]">Tanpa Selisih Lagi</span>
          </h1>
          <p className="motion-hero motion-hero-3 mt-5 max-w-xl text-[0.94rem] leading-relaxed text-white/65 sm:text-[1rem]">
            Kelola bahan baku dari input resep HPP, Auto Stock Deduction per
            transaksi, hingga peringatan Re-Order Point (ROP) otomatis. Tidak
            ada lagi kehabisan bahan mendadak atau selisih stok yang
            mencurigakan.
          </p>

          <div className="motion-hero motion-hero-4 mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to={ROUTES.AUTH.REGISTER}
              className="btn-site btn-site-primary"
            >
              Coba Gratis 14 Hari
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to={ROUTES.KONTAK}
              className="btn-site btn-site-outline-light"
            >
              Minta Demo Langsung
            </Link>
          </div>

          <div className="motion-hero motion-hero-5 mt-7 inline-flex items-center gap-3 rounded-2xl border border-amber-400/20 bg-amber-400/10 px-4 py-3">
            <AlertTriangle className="h-5 w-5 shrink-0 text-amber-300" />
            <span>
              <span className="block text-[0.76rem] font-semibold leading-tight text-amber-200">
                ROP ALERT — Biji Kopi Arabika
              </span>
              <span className="mt-1 block text-[0.68rem] leading-snug text-amber-200/65">
                Sisa stok 45g — di bawah batas minimum. Segera pesan ulang!
              </span>
            </span>
          </div>
        </div>

        <div className="motion-hero-visual relative lg:col-span-5">
          <div className="site-image-frame border border-white/10 shadow-[0_30px_70px_rgba(10, 10, 10,0.4)]">
            <LazyImage
              src={INVENTORY_HERO_IMAGE}
              srcSet={buildUnsplashSrcSet(INVENTORY_HERO_IMAGE, [480, 720, 1000])}
              sizes="(min-width: 1024px) 40vw, 92vw"
              width={1000}
              height={1250}
              alt="Manajemen Inventaris TERATUR"
              loading="eager"
              fetchPriority="high"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-2xl border border-[#0A0A0A]/5 bg-white p-4 text-[#0A0A0A] shadow-[0_20px_50px_rgba(10, 10, 10,0.25)] sm:right-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EBF3FF] text-[#0066FF]">
              <CheckCircle2 className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-[0.78rem] font-semibold leading-tight">
                Stok Sinkronisasi
              </span>
              <span className="mt-0.5 block text-[0.68rem] text-[#525252]">
                Real-time cloud sync
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
