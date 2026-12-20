import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MoveRight } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import { buildUnsplashSrcSet } from "@/shared/lib/image";
import { LazyImage } from "@/shared/ui/LazyImage";

const FINANCE_IMAGE =
  "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=1000&auto=format&fit=crop";

export const FinancialReportSection: React.FC = () => {
  return (
    <section className="public-section bg-white">
      <div className="public-container grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-5" data-reveal="clip">
          <div className="site-image-frame aspect-4/5 w-full shadow-[0_30px_70px_rgba(10, 10, 10,0.1)]">
            <LazyImage
              src={FINANCE_IMAGE}
              srcSet={buildUnsplashSrcSet(FINANCE_IMAGE, [480, 720, 1000])}
              sizes="(min-width: 1024px) 38vw, 92vw"
              width={1000}
              height={1250}
              alt="Manajemen Keuangan Outlet"
              loading="lazy"
              className="site-parallax h-full w-full object-cover"
            />
          </div>
        </div>

        <div
          className="lg:col-span-7 lg:pl-4"
          data-reveal="fade-up"
          data-reveal-delay="120"
        >
          <h2 className="public-h2 max-w-3xl">
            Kelola Operasional Bisnis Dengan{" "}
            <span className="text-[#1D7F0E]">Teratur!</span>
          </h2>
          <p className="public-lead mt-5 max-w-2xl">
            Integrasi penuh dari pembukuan kasir per-shift, diferensiasi
            pembayaran (QRIS vs Tunai), hingga pencatatan Just In Time dan Food
            Waste management system. Pantau marjin profit bersih tanpa perlu
            rekap nota manual lagi.
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <Link
              to={ROUTES.AUTH.REGISTER}
              className="btn-site btn-site-primary"
            >
              <span>Mulai Pakai Teratur.Id</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to={ROUTES.KONTAK} className="btn-site btn-site-outline-dark">
              <MoveRight className="h-4 w-4" />
              <span>Pelajari Lebih Lanjut</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
