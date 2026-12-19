import React from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import { Flattext } from "@/shared/ui";

export const PricingSection: React.FC = () => {
  const plans = [
    {
      name: "Starter (UMKM)",
      price: "Rp 149.000",
      period: "/ bulan",
      desc: "Cocok untuk usaha mikro yang baru memulai keteraturan.",
      features: [
        "1 Pengguna (Kasir)",
        "Maksimal 100 Produk",
        "Laporan Penjualan Harian",
        "Manajemen Stok Dasar",
        "Dukungan Email",
      ],
      cta: "Mulai Uji Coba",
      popular: false,
      color: "border-slate-100 bg-white",
    },
    {
      name: "Pro (Toko Berkembang)",
      price: "Rp 299.000",
      period: "/ bulan",
      desc: "Solusi lengkap untuk toko dengan transaksi aktif setiap hari.",
      features: [
        "Pengguna Kasir Tak Terbatas",
        "Produk & Kategori Tak Terbatas",
        "Laporan Keuangan Lengkap",
        "Notifikasi Stok Menipis",
        "Dukungan WhatsApp 24/7",
        "Sistem Diskon & Promo",
      ],
      cta: "Coba Pro Gratis",
      popular: true,
      color: "border-[#84C163] bg-white ring-2 ring-[#84C163]/10",
    },
    {
      name: "Enterprise (Multi-Cabang)",
      price: "Hubungi Kami",
      period: "",
      desc: "Untuk bisnis skala besar dengan kebutuhan kustomisasi khusus.",
      features: [
        "Semua Fitur Pro Terintegrasi",
        "Multi-Outlet / Multi-Gudang",
        "Analisis Prediksi Stok AI",
        "API Akses Kustom",
        "Dedicated Account Manager",
        "SLA Ketersediaan 99.9%",
      ],
      cta: "Hubungi Sales",
      popular: false,
      color: "border-slate-100 bg-white",
    },
  ];

  return (
    <section
      id="pricing"
      className="py-20 bg-slate-50 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div
          className="text-center max-w-2xl mx-auto mb-12"
          data-reveal
        >
          <Flattext text="Pilih Paket" cls="text-blue-500/70" />
          <p className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-3">
            Pilihan Paket Terbaik untuk Skala Bisnis Anda
          </p>
          <p className="text-base text-slate-600">
            Tanpa biaya tersembunyi. Mulai gratis selama 14 hari dan tingkatkan
            atau batalkan paket kapan saja.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              data-reveal
              data-reveal-delay={String(idx * 80)}
              className={`relative rounded-3xl p-8 border shadow-sm flex flex-col justify-between transition-[translate,scale,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-lg ${plan.color}`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#84C163] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Paling Populer
                </span>
              )}

              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {plan.name}
                </h3>
                <p className="text-slate-500 text-sm mb-6 min-h-[40px]">
                  {plan.desc}
                </p>

                <div className="mb-6 flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold text-slate-950">
                    {plan.price}
                  </span>
                  <span className="text-slate-500 text-sm">{plan.period}</span>
                </div>

                <hr className="border-slate-100 my-6" />

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, fIdx) => (
                    <li
                      key={fIdx}
                      className="flex items-start gap-3 text-sm text-slate-600"
                    >
                      <Check className="w-4 h-4 text-[#84C163] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to={
                  plan.price === "Hubungi Kami"
                    ? ROUTES.KONTAK
                    : ROUTES.AUTH.REGISTER
                }
                className={`w-full text-center py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  plan.popular
                    ? "bg-[#84C163] text-white shadow-md shadow-[#84C163]/20 hover:bg-[#72ad52]"
                    : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

