import React from "react";
import { CheckCircle2 } from "lucide-react";
import { Flattext } from "../../../components";

interface ShowcaseFeature {
  id: string;
  layout: "layout-1" | "layout-2" | "layout-3";
  badge: string;
  outletCount: string;
  title: string;
  subtitle?: string;
  desc: string;
  highlight?: string;
  bullets: string[];
  image: string;
  secondaryImage?: string;
  bandBg: string;
}

const SHOWCASE_FEATURES: ShowcaseFeature[] = [
  {
    id: "master-bahan-hpp",
    layout: "layout-1",
    badge: "Custom HPP Dengan Flexible ",
    outletCount: "",
    title: "Master Bahan & HPP",
    desc: "Kelola bahan baku mendalam sebagai acuan HPP/COGS resep menu untuk menjaga marjin profit bisnis Anda tetap sehat di setiap cabang.",
    bullets: [
      "Perhitungan HPP/COGS otomatis hingga ke satuan gramasi terkecil",
      "Notifikasi real-time saat harga beli supplier naik dan memengaruhi margin",
      "Konversi satuan beli ke satuan pakai resep (kg ke gram, liter ke ml)",
    ],
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=900&auto=format&fit=crop",
    bandBg: "bg-white",
  },
  {
    id: "auto-stock-deduction",
    layout: "layout-2",
    badge: "Online Real-Time Cloud & Offline Cachier",
    outletCount: "",
    title: "Auto Stock Deduction",
    desc: "Setiap kali menu terjual di kasir, stok bahan penyusun resep berkurang secara otomatis dan akurat per gram tanpa perlu rekap manual di akhir shift.",
    bullets: [
      "Pemotongan stok bahan baku & kemasan langsung saat transaksi kasir selesai",
      "Dukungan varian menu, modifier, serta paket bundling multi-resep",
      "Riwayat mutasi stok tercatat rapi per jam dan dapat diaudit kapan saja",
    ],
    image:
      "https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=900&auto=format&fit=crop",
    bandBg: "bg-slate-50/80 ",
  },
  {
    id: "waste-fraud-control",
    layout: "layout-3",
    badge: "Loss Control",
    outletCount: "",
    title: "Waste & Fraud Control",
    subtitle:
      "Catat bahan kedaluwarsa, rusak, selisih stock opname harian, dan deteksi dini indikasi fraud kasir dalam satu layar terpadu.",
    highlight:
      "Highlight: Deteksi otomatis selisih stok sistem vs fisik outlet dengan peringatan anomali langsung ke WhatsApp & dashboard owner.",
    desc: "Kontrol penuh atas kebocoran operasional dapur dan kasir sebelum menggerus profit bulanan.",
    bullets: [
      "Pencatatan waste & spoilage terstruktur",
      "Stock opname harian cepat via ponsel",
      "Audit log pembatalan transaksi kasir",
      "Laporan selisih varian bahan per shift",
    ],
    image:
      "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=1100&auto=format&fit=crop",
    bandBg: "bg-white",
  },
];

const FeaturesShowcase: React.FC = () => {
  return (
    <div id="master" className="w-full overflow-hidden">
      {/* Header Section Full-Width */}
      <section className="pt-20 pb-8 sm:pt-20 sm:pb-12 rounded-2xl">
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-4"
          data-aos="fade-up"
        >
          <div>
            {/*  */}
            <Flattext text="Fitur Unggulan Teratur.Id" cls="text-blue-500/70" />
            <h2 className=" inline-flex items-center  gap-1.5 text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mt-3 tracking-tight">
              Kenali fitur yang bikin semuanya lebih teratur.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-500 font-medium max-w-md leading-relaxed">
            Solusi lengkap pengelolaan stok, HPP, &amp; keuangan outlet Anda
            secara terstruktur tanpa proses manual yang rumit.
          </p>
        </div>
      </section>

      {/* Loop 3 Full-Bleed Showcase Sections (Tanpa Card) */}
      {SHOWCASE_FEATURES.map((feature, index) => {
        /* =========================================================
           LAYOUT 1: Media Vertikal Kiri (5 Kolom) + Teks Kanan (7 Kolom)
           ========================================================= */
        if (feature.layout === "layout-1") {
          return (
            <section
              key={feature.id}
              className={`py-10 sm:py-10 ${feature.bandBg} rounded-3xl`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  {/* Kolom Kiri: Mockup / Gambar Vertikal */}
                  <div
                    className="lg:col-span-5"
                    data-aos="fade-right"
                    data-aos-delay={index * 50}
                  >
                    <div className="relative aspect-4/5 w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-slate-100">
                      <img
                        src={feature.image}
                        alt={feature.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                      {/* FLOATING DESC */}
                      <div className="absolute bottom-4 left-4 rounded-xl bg-slate-900/80 backdrop-blur-md px-3.5 py-2 text-xs font-semibold text-white">
                        Dashboard Kontrol Selisih &amp; Waste Outlet
                      </div>
                    </div>
                  </div>

                  {/* Kolom Kanan: Badge + Judul + List Poin + Blok Ringkasan */}
                  <div
                    className="lg:col-span-7 flex flex-col justify-center"
                    data-aos="fade-left"
                    data-aos-delay={index * 50 + 100}
                  >
                    <div className="flex flex-wrap items-center gap-2.5 mb-4">
                      <span className="inline-block rounded-full bg-[#84C163]/15 px-3.5 py-1 text-md font-bold text-[#4d8231]">
                        • {feature.badge}
                      </span>
                      <span className="text-xs font-semibold text-slate-400">
                        {feature.outletCount}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-5">
                      {feature.title}
                    </h3>

                    <ul className="space-y-3.5 mb-7">
                      {feature.bullets.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm sm:text-base text-slate-700 font-medium"
                        >
                          <CheckCircle2 className="w-5 h-5 shrink-0 text-[#84C163] mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Blok Deskripsi */}
                    <div className="rounded-r-xl border-l-4 border-[#84C163] bg-slate-50 p-4 sm:p-5 text-sm sm:text-base leading-relaxed text-slate-600">
                      {feature.desc}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        }

        /* =========================================================
           LAYOUT 2: Teks Kiri (7 Kolom) + Media Vertikal Kanan (5 Kolom)
           ========================================================= */
        if (feature.layout === "layout-2") {
          return (
            <section
              key={feature.id}
              className={`py-14 sm:py-24 ${feature.bandBg}`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  {/* Kolom Kiri: Badge + Judul + List Poin + Blok Ringkasan */}
                  <div
                    className="lg:col-span-7 order-2 lg:order-1 flex flex-col justify-center"
                    data-aos="fade-right"
                  >
                    <div className="flex flex-wrap items-center gap-2.5 mb-4">
                      <span className="inline-block rounded-full bg-[#84C163]/15 px-3.5 py-1 text-md font-bold text-[#4d8231]">
                        • {feature.badge}
                      </span>
                      <span className="text-xs font-semibold text-slate-400">
                        {feature.outletCount}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-5">
                      {feature.title}
                    </h3>

                    <ul className="space-y-3.5 mb-7">
                      {feature.bullets.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm sm:text-base text-slate-700 font-medium"
                        >
                          <CheckCircle2 className="w-5 h-5 shrink-0 text-[#84C163] mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Blok Deskripsi */}
                    <div className="rounded-r-xl border-l-4 border-[#84C163] bg-white p-4 sm:p-5 text-sm sm:text-base leading-relaxed text-slate-600 shadow-xs">
                      {feature.desc}
                    </div>
                  </div>

                  {/* Kolom Kanan: Mockup / Gambar Vertikal */}
                  <div
                    className="lg:col-span-5 order-1 lg:order-2"
                    data-aos="fade-left"
                    data-aos-delay="100"
                  >
                    <div className="relative aspect-4/5 w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-slate-200">
                      <img
                        src={feature.image}
                        alt={feature.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 rounded-full bg-slate-900/85 backdrop-blur-md px-4 py-1.5 text-xs font-bold text-white flex items-center gap-1.5">
                        Sync Kasir Offline & Online Secara Real Time
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        }

        /* =========================================================
           LAYOUT 3: Split Atas (Mini Media + Judul) -> Highlight Banner -> Bawah (4 Poin + Media Lanskap Lebar)
           ========================================================= */
        return (
          <section
            key={feature.id}
            className={`py-10 sm:py-10 ${feature.bandBg} rounded-3xl`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8 sm:gap-10">
              {/* Baris Atas: Kotak Media Kecil (Kiri) + Judul & Subjudul (Kanan) */}
              <div
                className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-7"
                data-aos="fade-up"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <span className="inline-block rounded-full bg-[#84C163]/15 px-3.5 py-1 text-md font-bold text-[#4d8231]">
                      • {feature.badge}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      {feature.outletCount}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
                    {feature.subtitle}
                  </p>
                </div>
              </div>

              {/* Baris Tengah: Garis/Banner Highlight Lebar Penuh */}

              {/* Baris Bawah: 4 Baris Poin Pendek (Kiri 5 Kolom) + Kotak Media Lebar Lanskap (Kanan 7 Kolom) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div
                  className="lg:col-span-5 flex flex-col justify-center"
                  data-aos="fade-right"
                  data-aos-delay="100"
                >
                  <ul className="space-y-4">
                    {feature.bullets.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm sm:text-base text-slate-700 font-semibold border-b border-slate-100 pb-3.5 last:border-b-0 last:pb-0"
                      >
                        <CheckCircle2 className="w-5 h-5 shrink-0 text-[#84C163] mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="lg:col-span-7"
                  data-aos="fade-left"
                  data-aos-delay="150"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-slate-100">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute bottom-4 left-4 rounded-xl bg-slate-900/80 backdrop-blur-md px-3.5 py-2 text-xs font-semibold text-white">
                      Dashboard Kontrol Selisih &amp; Waste Outlet
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
};

export default FeaturesShowcase;
