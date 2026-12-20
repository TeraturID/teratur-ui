import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import { buildUnsplashSrcSet } from "@/shared/lib/image";
import { LazyImage } from "@/shared/ui/LazyImage";

const POS_HERO_IMAGE =
  "https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=1000&auto=format&fit=crop";

export const PosHero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#0A0A0A] text-white">
      <div className="site-dot-grid pointer-events-none absolute inset-0 opacity-15" />
      <div className="pointer-events-none absolute -right-24 top-0 h-[30rem] w-[30rem] rounded-full bg-[#0066FF]/25 blur-[130px]" />

      <div className="public-container relative grid gap-10 pb-16 pt-[8.5rem] sm:pb-20 sm:pt-[9.5rem] lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-24">
        <div className="lg:col-span-7">
          <span className="motion-hero motion-hero-1 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 public-eyebrow text-[#48C92B]">
            Point of Sale — Kasir Pintar
          </span>
          <h1 className="motion-hero motion-hero-2 public-h1-page mt-5 max-w-3xl text-white">
            Kasir Secepat Kilat,{" "}
            <span className="block text-[#48C92B]">Tanpa Error Manual</span>
          </h1>
          <p className="motion-hero motion-hero-3 mt-5 max-w-xl text-[0.94rem] leading-relaxed text-white/65 sm:text-[1rem]">
            Sistem POS TERATUR dirancang untuk kecepatan dan akurasi. Dari
            transaksi multi-payment, manajemen shift kasir, hingga cetak struk
            thermal — semua dalam antarmuka yang intuitif dan responsive.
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

        </div>

        <div className="motion-hero-visual relative lg:col-span-5">
          <div className="site-image-frame border border-white/10 shadow-[0_30px_70px_rgba(10, 10, 10,0.4)]">
            <LazyImage
              src={POS_HERO_IMAGE}
              srcSet={buildUnsplashSrcSet(POS_HERO_IMAGE, [480, 720, 1000])}
              sizes="(min-width: 1024px) 40vw, 92vw"
              width={1000}
              height={1250}
              alt="POS Kasir TERATUR"
              loading="eager"
              fetchPriority="high"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl border border-[#0A0A0A]/5 bg-white p-4 text-[#0A0A0A] shadow-[0_20px_50px_rgba(10, 10, 10,0.25)] sm:left-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFAE9] text-[#1D7F0E]">
              <CheckCircle2 className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-[0.78rem] font-semibold leading-tight">
                Transaksi Berhasil
              </span>
              <span className="mt-0.5 block text-[0.68rem] text-[#525252]">
                Stok otomatis terpotong
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
