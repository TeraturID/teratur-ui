import React from "react";
import { Link } from "react-router-dom";
import { UsersLayout } from "../../layouts";
import { Seo } from "../../components";
import { ROUTES } from "../../router/routes";
import {
  Zap,
  Smartphone,
  ShieldCheck,
  CreditCard,
  BarChart3,
  Printer,
  ArrowRight,
  CheckCircle2,
  Star,
} from "lucide-react";

const FEATURES = [
  {
    icon: Zap,
    title: "Transaksi < 10 Detik",
    desc: "Proses order dan pembayaran lebih cepat dari sistem manual manapun.",
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  {
    icon: Smartphone,
    title: "Multi-Device Ready",
    desc: "Tablet Android, iPad, PC, atau laptop — semua bisa dijadikan kasir seketika.",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    icon: ShieldCheck,
    title: "Shift & Role Kasir",
    desc: "Kontrol akses per staf, pencatatan shift harian, dan audit log lengkap.",
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  {
    icon: CreditCard,
    title: "QRIS & Multi-Payment",
    desc: "Terima tunai, QRIS dinamis (GoPay, OVO, DANA), kartu debit/kredit, dan e-wallet.",
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
  },
  {
    icon: Printer,
    title: "Cetak Struk Otomatis",
    desc: "Dukungan printer thermal Bluetooth / USB / LAN. Struk langsung tercetak usai transaksi.",
    iconBg: "bg-rose-50",
    iconColor: "text-rose-600",
  },
  {
    icon: BarChart3,
    title: "Rekap Shift Harian",
    desc: "Laporan penjualan, selisih kasir, dan ringkasan omset otomatis tiap tutup shift.",
    iconBg: "bg-teal-50",
    iconColor: "text-teal-600",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Buka Kasir & Mulai Shift",
    desc: "Staf login dengan PIN/akun, sistem mencatat waktu mulai shift secara otomatis.",
  },
  {
    step: "02",
    title: "Input Pesanan & Proses Pembayaran",
    desc: "Pilih menu, konfirmasi pesanan, lalu pilih metode bayar. QRIS QR code tampil otomatis.",
  },
  {
    step: "03",
    title: "Struk Tercetak, Stok Terpotong",
    desc: "Begitu konfirmasi lunas, struk langsung cetak dan stok bahan terpotong sesuai resep.",
  },
];

const TESTIMONIALS = [
  {
    name: "Rina Kusuma",
    role: "Owner Coffee Shop, Jakarta",
    quote:
      "Kasir TERATUR jauh lebih cepat dan simpel dibanding sistem lama kami. Cashier langsung bisa pakai tanpa training panjang.",
    rating: 5,
  },
  {
    name: "Bagas Wibowo",
    role: "Manager F&B Chain, Surabaya",
    quote:
      "Fitur QRIS-nya seamless banget. Pelanggan bayar, langsung konfirmasi, tidak pernah ada transaksi pending.",
    rating: 5,
  },
];

const POSPage: React.FC = () => {
  return (
    <UsersLayout>
      <Seo
        title="Point of Sale (POS) Kasir Pintar"
        description="Kasir POS cepat dengan QRIS, multi-payment, shift kasir, cetak struk otomatis, dan rekap penjualan harian untuk bisnis F&B."
        path={ROUTES.POS}
      />
      {/* ===== HERO ===== */}
      <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-[#1a2a1a] pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[#84C163]/5 pointer-events-none" />
        {/* Decorative blur */}
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#84C163]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-center lg:text-left">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#84C163]/20 text-[#84C163] border border-[#84C163]/30 text-xs font-extrabold uppercase tracking-widest">
                ⚡ Point of Sale — Kasir Pintar
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
                Kasir Secepat Kilat,{" "}
                <span className="text-[#84C163]">Tanpa Error Manual</span>
              </h1>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                Sistem POS TERATUR dirancang untuk kecepatan dan akurasi. Dari
                transaksi multi-payment, manajemen shift kasir, hingga cetak
                struk thermal — semua dalam antarmuka yang intuitif dan
                responsive.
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

              {/* Social proof mini */}
              <div className="flex items-center justify-center lg:justify-start gap-3 pt-2">
                <div className="flex -space-x-2">
                  {["A", "B", "C", "D"].map((l, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full bg-[#84C163]/20 border-2 border-slate-800 flex items-center justify-center text-[10px] font-bold text-[#84C163]"
                    >
                      {l}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-400">
                  <strong className="text-white">1.500+</strong> outlet aktif
                  menggunakan POS TERATUR
                </p>
              </div>
            </div>

            {/* Hero image */}
            <div className="relative">
              <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1556742049-0a6796d7c762?q=80&w=900&auto=format&fit=crop"
                  alt="POS Kasir TERATUR"
                  className="w-full h-auto object-cover"
                />
              </div>
              {/* Badge floating */}
              <div className="absolute -bottom-5 left-5 bg-white rounded-2xl p-4 shadow-xl border border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#84C163]/10 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-[#84C163]" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-900">
                    Transaksi Berhasil ✅
                  </p>
                  <p className="text-[10px] text-slate-400">
                    Stok otomatis terpotong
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

          {/* Features Grid */}
          <div className="space-y-8">
            <div className="text-center space-y-3 max-w-2xl mx-auto">
              <span className="text-[11px] font-bold text-[#84C163] uppercase tracking-wider bg-[#84C163]/10 px-2.5 py-1 rounded-md inline-block">
                FITUR UNGGULAN POS
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Semua yang Anda Butuhkan untuk Kasir Modern
              </h2>
              <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
                Dirancang khusus untuk bisnis F&B dan Retail Indonesia —
                lengkap, cepat, dan bisa langsung dipakai.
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
                3 Langkah Mudah Transaksi di Kasir
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {HOW_IT_WORKS.map((step, i) => (
                <div key={i} className="relative">
                  {i < HOW_IT_WORKS.length - 1 && (
                    <div className="hidden md:block absolute top-6 left-full w-full border-t-2 border-dashed border-slate-200 z-0" />
                  )}
                  <div className="relative z-10 space-y-3">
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
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div className="space-y-6">
            <h2 className="text-2xl font-extrabold text-slate-900 text-center">
              Kata Mereka yang Sudah Pakai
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
              Siap Mulai?
            </span>
            <h3 className="text-2xl sm:text-3xl font-black">
              Coba Kasir POS TERATUR Gratis Sekarang
            </h3>
            <p className="text-slate-300 text-sm max-w-lg mx-auto">
              14 hari uji coba penuh tanpa kartu kredit. Setup dalam 15 menit,
              langsung bisa melayani pelanggan.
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
            <p className="text-slate-400 text-xs">
              Sudah bergabung?{" "}
              <Link
                to={ROUTES.AUTH.LOGIN}
                className="text-[#84C163] font-bold hover:underline"
              >
                Masuk ke Dashboard
              </Link>
            </p>
          </div>
        </div>
      </div>
    </UsersLayout>
  );
};

export default POSPage;
