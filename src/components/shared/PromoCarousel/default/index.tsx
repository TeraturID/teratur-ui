import React from "react";
import { Carousel } from "antd";
import { Link } from "react-router-dom";
import {
  Clock,
  Zap,
  Sparkles,
  CheckCircle2,
  Package,
  FileText,
  CreditCard,
  ArrowUpRight,
} from "lucide-react";
import { Banner1, Banner2 } from "../../../../assets";
import { ROUTES } from "../../../../router/routes";

interface PromoBannerItem {
  id: number;
  image: string;
  alt: string;
  link?: string;
}

interface PromoCarouselProps {
  className?: string;
  showSideCards?: boolean;
}

const PromoCarousel: React.FC<PromoCarouselProps> = ({
  className = "",
  showSideCards = true,
}) => {
  // Data banner promo menggunakan banner gambar dari folder assets (1200 x 300 px)
  const promoBanners: PromoBannerItem[] = [
    {
      id: 1,
      image: Banner1,
      alt: "Dibuat untuk F&B Indonesia",
    },
    {
      id: 2,
      image: Banner2,
      alt: "Tumbuh Bersama UMKM",
    },
  ];

  return (
    <div className={`my-3 md:my-4 w-full ${className}`}>
      {showSideCards ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
          {/* Card Kiri (Desktop Only): Status Toko & Shift Kasir */}
          <div className="hidden lg:flex lg:col-span-3 flex-col justify-between p-4 bg-white rounded-2xl border border-slate-200/80 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-md transition-all duration-300">
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Outlet Buka
                </span>
                <span className="text-[11px] font-medium text-slate-500 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-400" />
                  Shift Pagi
                </span>
              </div>
              <h4 className="text-sm font-bold text-slate-900 leading-snug">
                TERATUR Resto & Cafe
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                Kasir: <span className="font-semibold text-slate-700">Julian W.</span>
              </p>
            </div>

            <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between mt-2">
              <span className="text-[11px] text-slate-500">Operasional POS</span>
              <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Normal
              </span>
            </div>
          </div>

          {/* Carousel Banner (Tengah): Ukuran disesuaikan sedikit lebih lapang agar gambar muat pas */}
          <div className="lg:col-span-6 overflow-hidden rounded-xl sm:rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-slate-200/80 bg-white">
            <Carousel
              autoplay
              effect="fade"
              autoplaySpeed={5000}
              className="teratur-carousel h-full"
            >
              {promoBanners.map((banner) => (
                <div key={banner.id} className="relative outline-none">
                  <div className="w-full aspect-[4/1] lg:aspect-auto lg:h-[200px] relative overflow-hidden rounded-xl sm:rounded-2xl bg-slate-100 flex items-center justify-center">
                    <img
                      src={banner.image}
                      alt={banner.alt}
                      className="w-full h-full object-cover object-center rounded-xl sm:rounded-2xl select-none block"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                </div>
              ))}
            </Carousel>
          </div>

          {/* Card Kanan (Desktop Only): Aksi Cepat & AI Assistant */}
          <div className="hidden lg:flex lg:col-span-3 flex-col justify-between p-4 bg-white rounded-2xl border border-slate-200/80 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-md transition-all duration-300">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span>Aksi Cepat</span>
              </div>
              <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                Shortcut
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 flex-grow mt-1">
              {/* Shortcut 1: Teratur AI */}
              <Link
                to={ROUTES.DASHBOARD.CHAT_AI}
                className="p-2 rounded-xl bg-gradient-to-br from-[#337DBC]/10 via-[#337DBC]/5 to-transparent hover:from-[#337DBC]/20 hover:to-[#337DBC]/10 border border-[#337DBC]/25 flex flex-col justify-between transition-all duration-200 group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-6 h-6 rounded-lg bg-[#337DBC] text-white flex items-center justify-center shadow-xs">
                    <Sparkles className="w-3 h-3 animate-pulse" />
                  </div>
                  <ArrowUpRight className="w-3 h-3 text-[#337DBC] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <span className="text-[11px] font-bold text-slate-800 group-hover:text-[#337DBC] transition-colors leading-tight">
                  Teratur AI
                </span>
              </Link>

              {/* Shortcut 2: Stok Bahan */}
              <Link
                to={ROUTES.DASHBOARD.PERSEDIAAN}
                className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100/90 border border-slate-200/70 hover:border-slate-300 flex flex-col justify-between transition-all duration-200 group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-6 h-6 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                    <Package className="w-3 h-3" />
                  </div>
                  <ArrowUpRight className="w-3 h-3 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <span className="text-[11px] font-semibold text-slate-700 group-hover:text-emerald-700 transition-colors leading-tight">
                  Stok Bahan
                </span>
              </Link>

              {/* Shortcut 3: Laporan Transaksi */}
              <Link
                to={ROUTES.DASHBOARD.LAPORAN_TRANSAKSI}
                className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100/90 border border-slate-200/70 hover:border-slate-300 flex flex-col justify-between transition-all duration-200 group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-6 h-6 rounded-lg bg-indigo-500/10 text-indigo-600 flex items-center justify-center">
                    <FileText className="w-3 h-3" />
                  </div>
                  <ArrowUpRight className="w-3 h-3 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <span className="text-[11px] font-semibold text-slate-700 group-hover:text-indigo-700 transition-colors leading-tight">
                  Laporan
                </span>
              </Link>

              {/* Shortcut 4: Catat Pengeluaran */}
              <Link
                to={ROUTES.DASHBOARD.PENGELUARAN}
                className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100/90 border border-slate-200/70 hover:border-slate-300 flex flex-col justify-between transition-all duration-200 group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-6 h-6 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center">
                    <CreditCard className="w-3 h-3" />
                  </div>
                  <ArrowUpRight className="w-3 h-3 text-slate-400 group-hover:text-amber-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <span className="text-[11px] font-semibold text-slate-700 group-hover:text-amber-700 transition-colors leading-tight">
                  Pengeluaran
                </span>
              </Link>
            </div>
          </div>
        </div>
      ) : (
        /* Versi Carousel Tunggal jika showSideCards dinonaktifkan */
        <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-2xl shadow-sm border border-slate-200/80 bg-white">
          <Carousel
            autoplay
            effect="fade"
            autoplaySpeed={5000}
            className="teratur-carousel"
          >
            {promoBanners.map((banner) => (
              <div key={banner.id} className="relative outline-none">
                <div className="w-full aspect-[4/1] relative overflow-hidden rounded-2xl bg-slate-50 flex items-center justify-center">
                  <img
                    src={banner.image}
                    alt={banner.alt}
                    className="w-full h-full object-cover object-center rounded-2xl select-none"
                    loading="eager"
                  />
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      )}

      {/* Kustomisasi CSS internal AntD Carousel agar transisi mulus dan bebas glitch */}
      <style>{`
        .teratur-carousel {
          line-height: 0;
        }
        .teratur-carousel .slick-slider,
        .teratur-carousel .slick-list,
        .teratur-carousel .slick-track {
          border-radius: inherit;
        }
        .teratur-carousel .slick-slide {
          overflow: hidden;
          border-radius: inherit;
        }
        .teratur-carousel .slick-slide > div {
          display: block;
          width: 100%;
          height: 100%;
        }
        .teratur-carousel .ant-carousel .slick-dots li button {
          background: #ffffff !important;
          opacity: 0.65;
          height: 3px !important;
          border-radius: 2px !important;
          transition: all 0.3s ease !important;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
        }
        .teratur-carousel .ant-carousel .slick-dots li.slick-active button {
          background: #337DBC !important;
          opacity: 1;
          width: 22px !important;
        }
        .teratur-carousel .ant-carousel .slick-dots {
          bottom: 10px !important;
          justify-content: center !important;
          padding: 0 !important;
        }
        @media (max-width: 640px) {
          .teratur-carousel .ant-carousel .slick-dots {
            bottom: 4px !important;
          }
          .teratur-carousel .ant-carousel .slick-dots li button {
            height: 2px !important;
          }
          .teratur-carousel .ant-carousel .slick-dots li.slick-active button {
            width: 14px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default PromoCarousel;
