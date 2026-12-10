import React from "react";
import { Link } from "react-router-dom";
import { UsersLayout } from "../../layouts";
import { Seo } from "../../components";
import { ROUTES } from "../../router/routes";
import {
  Package,
  TrendingDown,
  BarChart3,
  AlertTriangle,
  RefreshCw,
  ClipboardList,
  ArrowRight,
  CheckCircle2,
  Star,
} from "lucide-react";

const FEATURES = [
  {
    icon: RefreshCw,
    title: "Auto Stock Deduction",
    desc: "Stok bahan terpotong presisi per resep setiap kali menu terjual di kasir — real-time, tanpa input manual.",
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  {
    icon: AlertTriangle,
    title: "Re-Order Point (ROP) & JIT",
    desc: "Sistem menghitung batas kritis stok dan memberi peringatan pemesanan ulang otomatis sebelum kehabisan.",
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  {
    icon: ClipboardList,
    title: "Resep HPP (Bill of Materials)",
    desc: "Hubungkan menu ke bahan bakunya. Setiap porsi yang terjual memotong stok sesuai formulasi resep Anda.",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    icon: BarChart3,
    title: "Stock Opname Digital",
    desc: "Rekonsiliasi stok fisik vs sistem dengan mudah. Temukan selisih dan lakukan penyesuaian dalam satu klik.",
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
  },
  {
    icon: TrendingDown,
    title: "Waste & Fraud Control",
    desc: "Catat bahan kadaluwarsa, rusak, dan selisih mencurigakan. Deteksi dini potensi kebocoran stok.",
    iconBg: "bg-rose-50",
    iconColor: "text-rose-600",
  },
  {
    icon: Package,
    title: "Multi-Supplier & Kategori",
    desc: "Kelola supplier berbeda per kategori bahan. Lacak harga beli, stok masuk, dan riwayat pengadaan.",
    iconBg: "bg-teal-50",
    iconColor: "text-teal-600",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Daftarkan Bahan Baku & Resep",
    desc: "Input bahan baku beserta satuan (gram, ml, pcs). Buat resep tiap menu dengan proporsi bahan yang presisi.",
  },
  {
    step: "02",
    title: "Transaksi di Kasir, Stok Otomatis Berkurang",
    desc: "Setiap menu yang terjual di POS langsung memotong stok bahan sesuai resep secara real-time.",
  },
  {
    step: "03",
    title: "Pantau & Terima Notifikasi Stok Kritis",
    desc: "Dashboard menampilkan level stok semua bahan. Saat menyentuh ROP, sistem kirim alert dan rekomendasi order.",
  },
];

const METRICS = [
  { value: "30%", label: "Pengurangan Food Waste", color: "text-emerald-600" },
  { value: "98%", label: "Akurasi Stok Real-Time", color: "text-[#84C163]" },
  { value: "< 0%", label: "Selisih Stok Opname", color: "text-blue-600" },
  { value: "2x", label: "Lebih Cepat dari Manual", color: "text-purple-600" },
];

const TESTIMONIALS = [
  {
    name: "Dewi Puspita",
    role: "Owner Kafe Susu, Bandung",
    quote:
      "Sebelum pakai TERATUR, kami sering kehabisan susu di tengah rush hour. Sekarang dengan ROP alert, tidak pernah lagi kejadian seperti itu.",
    rating: 5,
  },
  {
    name: "Hendra Gunawan",
    role: "F&B Manager, 5 Cabang",
    quote:
      "Auto Stock Deduction benar-benar game changer. Tim kami tidak perlu lagi input stok manual setelah setiap transaksi.",
    rating: 5,
  },
];

const InventarisPage: React.FC = () => {
  return (
    <UsersLayout>
      <Seo
        title="Manajemen Inventaris & Auto Stock"
        description="Kelola stok bahan baku, resep HPP, re-order point, stock opname, waste control, dan multi-supplier dengan Teratur.Id."
        path={ROUTES.INVENTARIS}
      />
      {/* ===== HERO ===== */}
      <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-[#0d1f0d] pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[#84C163]/5 pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#84C163]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-6 text-center lg:text-left">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#84C163]/20 text-[#84C163] border border-[#84C163]/30 text-xs font-extrabold uppercase tracking-widest">
                📦 Manajemen Inventaris — Smart Stock
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
                Stok Selalu Akurat,{" "}
                <span className="text-[#84C163]">Tanpa Selisih Lagi</span>
              </h1>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                Kelola bahan baku dari input resep HPP, Auto Stock Deduction per
                transaksi, hingga peringatan Re-Order Point (ROP) otomatis. Tidak
                ada lagi kehabisan bahan mendadak atau selisih stok yang
                mencurigakan.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
                <Link
                  to={ROUTES.AUTH.REGISTER}
                  className="w-full sm:w-auto bg-[#84C163] hover:bg-[#72ad52] text-white font-extrabold text-sm px-7 py-4 rounded-full shadow-lg shadow-[#84C163]/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  Coba Gratis 14 Hari <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to={ROUTES.KONTAK}
                  className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-6 py-4 rounded-full border border-white/20 transition-all flex items-center justify-center gap-2"
                >
                  Minta Demo Langsung
                </Link>
              </div>

              {/* ROP Alert Demo Badge */}
              <div className="inline-flex items-center gap-3 bg-amber-900/30 border border-amber-600/30 rounded-2xl px-4 py-3">
                <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
                <div className="text-left">
                  <p className="text-xs font-extrabold text-amber-300">
                    ⚠️ ROP ALERT — Biji Kopi Arabika
                  </p>
                  <p className="text-[10px] text-amber-400/80">
                    Sisa stok 45g — di bawah batas minimum. Segera pesan ulang!
                  </p>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=900&auto=format&fit=crop"
                  alt="Manajemen Inventaris TERATUR"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -bottom-5 right-5 bg-white rounded-2xl p-4 shadow-xl border border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-900">
                    Stok Sinkronisasi
                  </p>
                  <p className="text-[10px] text-slate-400">
                    Real-time cloud sync
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== CONTENT ===== */}
      <div className="bg-slate-50 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 pt-20">

          {/* Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {METRICS.map((m, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm text-center"
              >
                <p className={`text-3xl sm:text-4xl font-black ${m.color} mb-1`}>
                  {m.value}
                </p>
                <p className="text-xs text-slate-500 font-medium leading-snug">
                  {m.label}
                </p>
              </div>
            ))}
          </div>

          {/* Features */}
          <div className="space-y-8">
            <div className="text-center space-y-3 max-w-2xl mx-auto">
              <span className="text-[11px] font-bold text-[#84C163] uppercase tracking-wider bg-[#84C163]/10 px-2.5 py-1 rounded-md inline-block">
                FITUR MANAJEMEN STOK
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Kendali Penuh atas Setiap Gram Bahan Baku
              </h2>
              <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
                Dari level bahan mentah hingga laporan waste — semua termonitor
                dalam satu sistem yang terhubung dengan kasir.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {FEATURES.map((feat, i) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={i}
                    className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-lg hover:border-[#84C163]/30 transition-all duration-300 group"
                  >
                    <div
                      className={`w-12 h-12 ${feat.iconBg} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition`}
                    >
                      <Icon className={`w-6 h-6 ${feat.iconColor}`} />
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900 mb-2">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* How it Works */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-8">
            <div className="text-center space-y-2">
              <span className="text-[11px] font-bold text-[#84C163] uppercase tracking-wider bg-[#84C163]/10 px-2.5 py-1 rounded-md inline-block">
                CARA KERJA
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                3 Langkah Kelola Stok Secara Otomatis
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {HOW_IT_WORKS.map((step, i) => (
                <div key={i} className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#84C163] text-white flex items-center justify-center font-black text-base shadow-md shadow-[#84C163]/25">
                    {step.step}
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div className="space-y-6">
            <h2 className="text-2xl font-extrabold text-slate-900 text-center">
              Cerita Sukses dari Pelanggan
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {TESTIMONIALS.map((t, i) => (
                <div
                  key={i}
                  className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4"
                >
                  <div className="flex items-center gap-1">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star
                        key={j}
                        className="w-4 h-4 text-amber-400 fill-amber-400"
                      />
                    ))}
                  </div>
                  <p className="text-slate-700 text-sm leading-relaxed italic">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#84C163] flex items-center justify-center text-white font-extrabold text-sm">
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="text-xs font-extrabold text-slate-900">
                        {t.name}
                      </p>
                      <p className="text-[10px] text-slate-400">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-[#1E293B] rounded-3xl p-10 sm:p-14 text-white text-center space-y-5 border border-slate-700 shadow-xl">
            <span className="inline-block text-[10px] font-extrabold text-[#84C163] uppercase tracking-widest bg-[#84C163]/10 px-3 py-1 rounded-full border border-[#84C163]/30">
              Siap Kendalikan Stok Anda?
            </span>
            <h3 className="text-2xl sm:text-3xl font-black">
              Mulai Manajemen Inventaris Cerdas Hari Ini
            </h3>
            <p className="text-slate-300 text-sm max-w-lg mx-auto">
              14 hari gratis tanpa kartu kredit. Import data stok dari Excel,
              langsung terhubung ke kasir POS.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to={ROUTES.AUTH.REGISTER}
                className="bg-[#84C163] hover:bg-[#72ad52] text-white font-extrabold text-sm px-8 py-4 rounded-xl transition shadow-lg shadow-[#84C163]/30 active:scale-[0.98] flex items-center gap-2"
              >
                Mulai Uji Coba Gratis <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={ROUTES.KONTAK}
                className="bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-6 py-4 rounded-xl border border-white/20 transition flex items-center gap-2"
              >
                Jadwalkan Demo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </UsersLayout>
  );
};

export default InventarisPage;
