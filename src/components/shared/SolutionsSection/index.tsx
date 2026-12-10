import React, { useState } from "react";
import { Store, Utensils, Scissors, Check, ArrowRight } from "lucide-react";

interface SolutionItem {
  id: string;
  tabLabel: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
  features: string[];
  mockupTitle: string;
  mockupStats: { label: string; value: string; color: string }[];
  highlightColor: string;
}

const SolutionsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("retail");

  const solutions: SolutionItem[] = [
    {
      id: "retail",
      tabLabel: "Ritel & Minimarket",
      icon: <Store className="w-5 h-5" />,
      title: "Kelola Ribuan Barang & Stok Akurat Tanpa Hambatan",
      desc: "Dirancang khusus untuk ritel dengan perputaran barang yang cepat. TERATUR memudahkan pencarian barang, scan barcode kasir, dan pengingat otomatis stok minimum.",
      features: [
        "Pencatatan ribuan SKU barang tak terbatas",
        "Scan barcode kasir super cepat & input stok otomatis",
        "Notifikasi real-time stok menipis langsung ke HP",
        "Pencatatan data supplier & riwayat beli barang grosir"
      ],
      mockupTitle: "Dashboard Ritel - Teratur.ID",
      mockupStats: [
        { label: "Total Transaksi", value: "142 Transaksi", color: "text-[#337DBC]" },
        { label: "Stok Menipis", value: "3 Barang", color: "text-red-500" },
        { label: "Pendapatan Hari Ini", value: "Rp 3.420.000", color: "text-[#84C163]" }
      ],
      highlightColor: "#337DBC"
    },
    {
      id: "fnb",
      tabLabel: "F&B (Café & Resto)",
      icon: <Utensils className="w-5 h-5" />,
      title: "Sistem Pemesanan Cepat & Manajemen Meja Efisien",
      desc: "Maksimalkan kepuasan pelanggan café atau restoran Anda dengan pencatatan meja kasir yang rapi, pengaturan menu varian (addon), dan cetak struk pesanan ke dapur.",
      features: [
        "Manajemen tata letak meja kasir interaktif",
        "Varian menu kustom (misal: tingkat kemanisan, ukuran cup)",
        "Kirim detail pesanan otomatis ke printer dapur",
        "Gabung bill transaksi / pisahkan pembayaran (split bill)"
      ],
      mockupTitle: "Dashboard Café & Resto - Teratur.ID",
      mockupStats: [
        { label: "Meja Terisi", value: "12 / 15 Meja", color: "text-[#63B7B0]" },
        { label: "Pesanan Dapur", value: "4 Antrean", color: "text-amber-500" },
        { label: "Omset Penjualan", value: "Rp 5.120.000", color: "text-[#84C163]" }
      ],
      highlightColor: "#84C163"
    },
    {
      id: "service",
      tabLabel: "Jasa & Salon",
      icon: <Scissors className="w-5 h-5" />,
      title: "Penjadwalan Layanan & Perhitungan Komisi Karyawan",
      desc: "Kelola usaha jasa seperti barbershop, salon kecantikan, spa, atau laundry dengan penjadwalan antrean yang teratur dan kalkulasi bagi hasil staf otomatis.",
      features: [
        "Pencatatan nama staf terapis/kapster untuk tiap orderan",
        "Perhitungan komisi staf otomatis sesuai persentase jasa",
        "Manajemen riwayat pelayanan per pelanggan (CRM)",
        "Paket bundling jasa dan produk ritel sekaligus"
      ],
      mockupTitle: "Dashboard Jasa & Salon - Teratur.ID",
      mockupStats: [
        { label: "Layanan Aktif", value: "8 Antrean", color: "text-indigo-600" },
        { label: "Komisi Staf Terbayar", value: "Rp 1.150.000", color: "text-slate-500" },
        { label: "Total Omset Jasa", value: "Rp 2.890.000", color: "text-[#84C163]" }
      ],
      highlightColor: "#63B7B0"
    }
  ];

  const current = solutions.find((sol) => sol.id === activeTab) || solutions[0];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-[#84C163] text-xs font-bold uppercase tracking-wider mb-2">SOLUSI BISNIS</h2>
          <p className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-3">
            Satu Aplikasi, Cocok untuk Berbagai Bidang Usaha
          </p>
          <p className="text-base text-slate-500">
            Dapatkan fungsionalitas dan fitur spesifik yang didesain khusus sesuai karakteristik unik industri Anda.
          </p>
        </div>

        {/* Tab Buttons (Moka & Majoo style) */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {solutions.map((sol) => {
            const isActive = sol.id === activeTab;
            return (
              <button
                key={sol.id}
                onClick={() => setActiveTab(sol.id)}
                className={`flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 border ${
                  isActive
                    ? "bg-slate-900 border-slate-900 text-white shadow-md"
                    : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {sol.icon}
                {sol.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Dynamic Solution Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[400px]">
          
          {/* Left: Text Details (Grid span 5) */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-2xl font-bold text-slate-950 leading-tight">
              {current.title}
            </h3>
            <p className="text-base text-slate-600 leading-relaxed">
              {current.desc}
            </p>

            <ul className="space-y-3">
              {current.features.map((feat, fIdx) => (
                <li key={fIdx} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <div className="w-5 h-5 rounded-full bg-[#84C163]/10 flex items-center justify-center text-[#84C163] shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <a
                href="#demo"
                className="inline-flex items-center gap-1 text-sm font-bold text-[#337DBC] hover:text-[#25669b] group"
              >
                Konsultasikan Solusi {current.tabLabel} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Right: Mockup Preview (Grid span 7) */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50 border border-slate-200/80 rounded-3xl p-4 sm:p-6 shadow-xl relative overflow-hidden">
              
              {/* Browser style bar */}
              <div className="flex items-center gap-2 border-b border-slate-200/80 pb-4 mb-5">
                <div className="flex gap-1.5 shrink-0">
                  <div className="h-3 w-3 rounded-full bg-red-400"></div>
                  <div className="h-3 w-3 rounded-full bg-yellow-400"></div>
                  <div className="h-3 w-3 rounded-full bg-green-400"></div>
                </div>
                <div className="mx-auto rounded-md bg-white px-6 py-0.5 text-xs text-slate-400 border border-slate-200/50 shadow-inner truncate max-w-[200px]">
                  {current.mockupTitle}
                </div>
                <div className="w-10"></div>
              </div>

              {/* Dashboard Layout Preview */}
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {current.mockupStats.map((stat, sIdx) => (
                    <div key={sIdx} className="bg-white border border-slate-100 p-4 rounded-xl shadow-sm">
                      <p className="text-xs text-slate-400 uppercase font-semibold tracking-wider mb-1">{stat.label}</p>
                      <p className={`text-lg font-bold ${stat.color}`}>{stat.value}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-150 pb-2">
                    <p className="text-xs font-bold text-slate-800">Riwayat Penjualan Real-Time</p>
                    <span className="text-[10px] bg-[#84C163]/10 text-[#84C163] px-2 py-0.5 rounded-full font-bold">Sinkron</span>
                  </div>
                  <div className="space-y-2.5">
                    <div className="flex justify-between items-center text-xs">
                      <div>
                        <p className="font-semibold text-slate-800">TR-0094 - 10:14 WIB</p>
                        <p className="text-[10px] text-slate-400">Pembayaran QRIS Mandiri</p>
                      </div>
                      <p className="font-bold text-emerald-600">+ Rp 245.000</p>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <div>
                        <p className="font-semibold text-slate-800">TR-0093 - 09:58 WIB</p>
                        <p className="text-[10px] text-slate-400">Pembayaran Tunai</p>
                      </div>
                      <p className="font-bold text-emerald-600">+ Rp 85.000</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default SolutionsSection;
