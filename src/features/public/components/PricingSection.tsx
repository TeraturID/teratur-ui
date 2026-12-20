import React from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";

const PLANS = [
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
  },
];

const planButtonClass = (popular: boolean, isContact: boolean) => {
  if (popular) return "btn-site-primary";
  if (isContact) return "btn-site-outline-dark";
  return "btn-site-dark";
};

export const PricingSection: React.FC = () => {
  return (
    <section id="pricing" className="public-section bg-white">
      <div className="public-container">
        <div
          className="mb-10 grid gap-6 sm:mb-14 lg:grid-cols-12 lg:items-end"
          data-reveal="fade-up"
        >
          <div className="lg:col-span-7">
            <h2 className="public-h2 mt-4 max-w-3xl">
              Pilihan Paket Terbaik untuk Skala Bisnis Anda
            </h2>
          </div>
          <p className="public-lead lg:col-span-5">
            Tanpa biaya tersembunyi. Mulai gratis selama 14 hari dan tingkatkan
            atau batalkan paket kapan saja.
          </p>
        </div>

        <div className="grid items-stretch gap-4 md:grid-cols-3 lg:gap-5">
          {PLANS.map((plan, index) => {
            const isContact = plan.price === "Hubungi Kami";
            const mutedText = plan.popular ? "text-white/60" : "text-[#525252]";
            const featureText = plan.popular
              ? "text-white/80"
              : "text-[#262626]";
            const divider = plan.popular
              ? "border-white/12"
              : "border-[#0A0A0A]/10";
            return (
              <div
                key={plan.name}
                data-reveal="fade-up"
                data-reveal-delay={String(index * 90)}
                className={`relative flex flex-col rounded-[1.75rem] p-6 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1.5 sm:p-8 ${
                  plan.popular
                    ? "bg-[#0A0A0A] text-white shadow-[0_30px_65px_rgba(10, 10, 10,0.2)]"
                    : "border border-[#0A0A0A]/10 bg-[#F6F6F6] text-[#0A0A0A]"
                }`}
              >
                {plan.popular && (
                  <span className="absolute right-5 top-6 rounded-full bg-[#0066FF] px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-white">
                    Paling Populer
                  </span>
                )}

                <h3
                  className={`pr-24 text-[0.96rem] font-semibold leading-snug tracking-[-0.015em] ${
                    plan.popular ? "text-white" : "text-[#0A0A0A]"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`mt-3 min-h-[44px] text-[0.83rem] leading-relaxed ${mutedText}`}
                >
                  {plan.desc}
                </p>

                <div className={`mt-6 border-t pt-6 ${divider}`}>
                  <div className="flex flex-wrap items-baseline gap-1.5">
                    <span className="public-display text-[2.15rem] leading-none sm:text-[2.45rem]">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className={`text-[0.78rem] ${mutedText}`}>
                        {plan.period}
                      </span>
                    )}
                  </div>
                </div>

                <ul
                  className={`mt-7 flex-1 space-y-3.5 border-t pt-7 ${divider}`}
                >
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex items-start gap-2.5 text-[0.83rem] leading-snug ${featureText}`}
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                          plan.popular
                            ? "bg-[#48C92B] text-[#0A0A0A]"
                            : "bg-[#0066FF]/[0.08] text-[#0066FF]"
                        }`}
                      >
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={isContact ? ROUTES.KONTAK : ROUTES.AUTH.REGISTER}
                  className={`btn-site mt-8 w-full ${planButtonClass(plan.popular, isContact)}`}
                >
                  {plan.cta}
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
