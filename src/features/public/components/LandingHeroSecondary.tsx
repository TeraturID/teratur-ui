import { Link } from "react-router-dom";
import {
  ArrowRight,
  // BarChart3,
  // Boxes,
  // CheckCircle2,
  // // RefreshCw,
  // WifiOff,
} from "lucide-react";
import { buildUnsplashSrcSet } from "@/shared/lib/image";
import { LazyImage } from "@/shared/ui/LazyImage";

const POS_IMAGE =
  "https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=900&auto=format&fit=crop";
const COFFEE_IMAGE =
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=560&auto=format&fit=crop";

const pillars = [
  { label: "Auto Stock Deduction" },
  { label: "Laporan real-time" },
  { label: "Multi-outlet" },
  { label: "Mode offline-first" },
];

export const LandingHeroSecondary: React.FC = () => {
  return (
    <div className="hero-secondary-layer absolute inset-0 z-0 overflow-hidden bg-[#F6F6F6] text-[#0A0A0A]">
      <div className="decor-blob absolute -right-32 top-[-10%] h-[34rem] w-[34rem] rounded-full bg-[#48C92B]/25 blur-[110px]" />
      <div className="decor-blob absolute bottom-[-20%] left-[-12%] h-[30rem] w-[30rem] rounded-full bg-[#0066FF]/12 blur-[120px]" />

      <div className="public-container relative flex h-full flex-col justify-center pb-8 pt-24 sm:pt-28">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <h2 className="public-h1 max-w-xl">
              Dari bahan baku sampai{" "}
              <span className="text-[#1D7F0E]">laba bersih.</span>
            </h2>
            <p className="public-lead mt-5 max-w-lg">
              Pantau setiap gram bahan, transaksi kasir, dan marjin profit
              outlet Anda dari satu dashboard yang selalu terhubung.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-3">
              {pillars.map((pillar) => {
                return (
                  <div
                    key={pillar.label}
                    className="flex items-center gap-2.5 text-[0.8rem] font-medium text-[#262626]"
                  >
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
            <div className="site-image-frame absolute right-0 top-0 h-[88%] w-[72%] shadow-[0_30px_70px_rgba(10, 10, 10,0.16)]">
              <LazyImage
                src={POS_IMAGE}
                srcSet={buildUnsplashSrcSet(POS_IMAGE, [480, 720, 900])}
                sizes="(min-width: 1024px) 42vw, 70vw"
                width={900}
                height={600}
                alt="Transaksi kasir modern dengan pembayaran digital"
                loading="lazy"
                fetchPriority="low"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute bottom-0 left-0 w-[42%] overflow-hidden rounded-[1.5rem] border-4 border-[#F6F6F6] bg-white shadow-xl">
              <LazyImage
                src={COFFEE_IMAGE}
                srcSet={buildUnsplashSrcSet(COFFEE_IMAGE, [280, 420, 560])}
                sizes="220px"
                width={560}
                height={560}
                alt="Secangkir kopi dari resep bahan baku terukur"
                loading="lazy"
                fetchPriority="low"
                className="aspect-square w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
