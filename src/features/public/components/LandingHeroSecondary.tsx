import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Boxes,
  CheckCircle2,
  RefreshCw,
  WifiOff,
} from "lucide-react";
import { buildUnsplashSrcSet } from "@/shared/lib/image";

const POS_IMAGE =
  "https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=900&auto=format&fit=crop";
const COFFEE_IMAGE =
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=560&auto=format&fit=crop";

const pillars = [
  { icon: RefreshCw, label: "Auto Stock Deduction" },
  { icon: BarChart3, label: "Laporan real-time" },
  { icon: Boxes, label: "Multi-outlet" },
  { icon: WifiOff, label: "Mode offline-first" },
];

export const LandingHeroSecondary: React.FC = () => {
  return (
    <div className="hero-secondary-layer absolute inset-0 z-0 overflow-hidden bg-[#f7f6f5] text-[#030303]">
      <div className="decor-blob absolute -right-32 top-[-10%] h-[34rem] w-[34rem] rounded-full bg-[#84c163]/25 blur-[110px]" />
      <div className="decor-blob absolute bottom-[-20%] left-[-12%] h-[30rem] w-[30rem] rounded-full bg-[#006aff]/12 blur-[120px]" />

      <div className="public-container relative flex h-full flex-col justify-center pb-8 pt-24 sm:pt-28">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <span className="public-eyebrow text-[#006aff]">
              Satu platform, semua teratur
            </span>
            <h2 className="public-h2 mt-4 max-w-xl">
              Dari bahan baku sampai{" "}
              <span className="text-[#5f9c42]">laba bersih.</span>
            </h2>
            <p className="public-lead mt-5 max-w-lg">
              Pantau setiap gram bahan, transaksi kasir, dan marjin profit
              outlet Anda dari satu dashboard yang selalu terhubung.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-3">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.label}
                    className="flex items-center gap-2.5 text-[0.8rem] font-medium text-[#333333]"
                  >
                    <span className="site-icon-tile h-8 w-8 rounded-lg">
                      <Icon className="h-4 w-4" />
                    </span>
                    {pillar.label}
                  </div>
                );
              })}
            </div>

            <Link to="/#master" className="site-link mt-7">
              Jelajahi fitur
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="relative hidden h-[24rem] sm:block lg:col-span-6 lg:h-[30rem]">
            <div className="site-image-frame absolute right-0 top-0 h-[88%] w-[72%] shadow-[0_30px_70px_rgba(0,0,0,0.16)]">
              <img
                src={POS_IMAGE}
                srcSet={buildUnsplashSrcSet(POS_IMAGE, [480, 720, 900])}
                sizes="(min-width: 1024px) 42vw, 70vw"
                width={900}
                height={600}
                alt="Transaksi kasir modern dengan pembayaran digital"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="absolute bottom-0 left-0 w-[42%] overflow-hidden rounded-[1.5rem] border-4 border-[#f7f6f5] bg-white shadow-xl">
              <img
                src={COFFEE_IMAGE}
                srcSet={buildUnsplashSrcSet(COFFEE_IMAGE, [280, 420, 560])}
                sizes="220px"
                width={560}
                height={560}
                alt="Secangkir kopi dari resep bahan baku terukur"
                className="aspect-square w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="animate-float-slow absolute left-[6%] top-[10%] flex items-center gap-3 rounded-2xl border border-black/5 bg-white/95 px-4 py-3 shadow-[0_16px_40px_rgba(0,0,0,0.12)] backdrop-blur">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#eef7e8] text-[#5f9c42]">
                <CheckCircle2 className="h-[1.1rem] w-[1.1rem]" />
              </span>
              <span>
                <span className="block text-[0.72rem] font-semibold leading-tight">
                  Stok terpotong otomatis
                </span>
                <span className="mt-0.5 block text-[0.62rem] text-[#737373]">
                  Kopi Susu Aren • 18g kopi, 120ml susu
                </span>
              </span>
            </div>

            <div
              className="animate-float-slow absolute bottom-[16%] right-[2%] rounded-2xl bg-[#030303] px-4 py-3 text-white shadow-[0_18px_44px_rgba(0,0,0,0.22)]"
              style={{ animationDelay: "1.2s" }}
            >
              <span className="block text-[0.62rem] uppercase tracking-[0.14em] text-white/45">
                HPP terhitung otomatis
              </span>
              <span className="mt-1 block text-[0.78rem] font-semibold">
                Margin tetap terjaga
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
