import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ChevronsDown,
  PlayCircle,
} from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import { buildUnsplashSrcSet } from "@/shared/lib/image";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=85&w=1600&auto=format&fit=crop";
const HERO_SRCSET = buildUnsplashSrcSet(HERO_IMAGE, [640, 960, 1280, 1600]);

const highlights = [
  "Auto Stock Deduction per gram",
  "HPP & margin otomatis",
  "Laporan keuangan real-time",
  "Multi-outlet & role kasir",
];

export const LandingHeroPrimary: React.FC = () => {
  return (
    <div className="relative flex h-full min-h-svh flex-1 flex-col overflow-hidden bg-[#030303] text-white">
      <img
        src={HERO_IMAGE}
        srcSet={HERO_SRCSET}
        sizes="100vw"
        width={1600}
        height={900}
        alt="Suasana operasional cafe dengan kasir dan pelanggan"
        fetchPriority="high"
        decoding="async"
        className="hero-bg-image absolute inset-0 h-full w-full object-cover opacity-65"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,3,3,0.78)_0%,rgba(3,3,3,0.28)_42%,rgba(3,3,3,0.92)_100%)]" />
      <div className="site-dot-grid pointer-events-none absolute inset-0 opacity-25" />

      <div className="public-container relative z-10 flex h-full flex-1 flex-col pb-24 pt-[6.5rem] sm:pb-8 sm:pt-[7.5rem]">
        <div className="motion-hero motion-hero-1 flex items-center justify-between gap-4">
          <span className="public-eyebrow text-white/80">
            POS • INVENTORY • FINANCE
          </span>
          <span className="hidden text-[0.68rem] font-medium tracking-[0.08em] text-white/50 uppercase sm:block">
            Untuk bisnis F&amp;B Indonesia
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-center py-6 sm:py-8">
          <h1 className="public-h1 max-w-5xl text-white">
            <span
              className="hero-line"
              style={{ "--line-delay": "40ms" } as CSSProperties}
            >
              <span>Kelola bisnis &amp;</span>
            </span>
            <span
              className="hero-line"
              style={{ "--line-delay": "150ms" } as CSSProperties}
            >
              <span>stok kasir</span>
            </span>
            <span
              className="hero-line text-[#84c163]"
              style={{ "--line-delay": "260ms" } as CSSProperties}
            >
              <span>lebih teratur.</span>
            </span>
          </h1>

          <div className="mt-6 grid max-w-6xl gap-6 sm:mt-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-7">
              <p className="motion-hero motion-hero-3 max-w-2xl text-[0.92rem] leading-relaxed text-white/75 sm:text-[1rem]">
                Otomatisasi resep HPP, pemotongan stok bahan baku per-gram
                real-time (Auto Deduction), Just In Time replenishment, hingga
                pencatatan Food Waste dalam satu sistem terpadu.
              </p>

              <div className="motion-hero motion-hero-4 mt-6 flex flex-wrap items-center gap-3">
                <Link to="/#simulasi" className="btn-site btn-site-primary">
                  Coba Simulator Kasir
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to={ROUTES.TUTORIAL}
                  className="btn-site btn-site-outline-light"
                >
                  <PlayCircle className="h-4 w-4" />
                  <span>Lihat Video Panduan</span>
                </Link>
                <Link
                  to={ROUTES.AUTH.REGISTER}
                  className="site-link site-link-light ml-1"
                >
                  <span>Daftar Akun</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <ul className="motion-hero motion-hero-5 grid gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-7">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[0.78rem] font-medium leading-snug text-white/80"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#84c163]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="motion-hero motion-hero-5 flex flex-col gap-3 border-t border-white/15 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="hero-mobile-trust text-[0.68rem] font-medium text-white/45 sm:text-[0.72rem]">
            Uji coba gratis 14 hari • Tanpa kartu kredit • Batalkan kapan saja
          </p>
          <div className="hero-mobile-scroll-cue flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-white/45">
            <span>Scroll untuk lihat lebih dekat</span>
            <span className="hero-scroll-cue inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/20">
              <ChevronsDown className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
