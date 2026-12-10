import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { UsersLayout } from "../../layouts";
import {
  Seo,
  VideoTutorialSection,
  PreFooter,
  CTASection,
} from "../../components";
import {
  CheckCircle2,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Zap,
  Layers,
  ChevronRight,
  MonitorCheck,
  Headphones,
} from "lucide-react";
import { ROUTES } from "../../router/routes";

const STEP_GUIDES = [
  {
    step: "01",
    title: "Buat Akun & Profil Outlet",
    desc: "Daftar gratis dalam 2 menit. Konfigurasikan jam operasional, nama outlet F&B, dan nomor meja Anda.",
    highlight: "Setup 2 Menit",
  },
  {
    step: "02",
    title: "Atur Bahan Baku & Resep Menu (HPP)",
    desc: "Masukkan bahan baku per gram/ml, tentukan harga beli, dan susun komposisi resep untuk kalkulasi HPP otomatis.",
    highlight: "Presisi Per Gram",
  },
  {
    step: "03",
    title: "Koneksikan Perangkat Kasir (POS)",
    desc: "Sambungkan printer struk Bluetooth/USB dan scanner barcode dengan mudah tanpa instalasi rumit.",
    highlight: "Plug & Play",
  },
  {
    step: "04",
    title: "Mulai Transaksi & Pantau Real-Time",
    desc: "Layani pesanan pelanggan. Stok otomatis terpotong per gram dan laporan laba rugi tersaji secara real-time.",
    highlight: "Laporan Otomatis",
  },
];

const TUTORIAL_MODULES = [
  {
    title: "Manajemen Resep & Margin HPP",
    desc: "Pelajari cara menyusun Bill of Materials (BOM) agar profit setiap menu terpantau presisi setiap saat.",
    icon: Layers,
  },
  {
    title: "Sistem Peringatan Stok Minimum (JIT)",
    desc: "Cegah kehabisan bahan baku dengan sistem peringatan otomatis dan rekomendasi PO ke supplier.",
    icon: Zap,
  },
  {
    title: "Multi-Role & Pembagian Akses Staf",
    desc: "Atur hak akses kasir, barista, kepala gudang, hingga manajer outlet dengan keamanan penuh.",
    icon: ShieldCheck,
  },
  {
    title: "Laporan Keuangan & Analisis Penjualan",
    desc: "Eksport laporan omzet kotor, total HPP, food waste, dan margin laba bersih dalam format Excel atau PDF.",
    icon: MonitorCheck,
  },
];

const TutorialPage: React.FC = () => {
  useEffect(() => {
    AOS.init({
      duration: 500,
      once: true,
      easing: "ease-out-cubic",
      offset: 20,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <UsersLayout>
      <Seo
        title="Video Tutorial & Panduan Lengkap | Teratur.Id"
        description="Pelajari cara kerja sistem POS, manajemen stok bahan baku per gram, resep HPP otomatis, dan laporan laba rugi real-time di Teratur.Id."
        path={ROUTES.TUTORIAL}
      />

      <div className="pt-2 sm:pt-4 pb-12 sm:pb-16 space-y-12 sm:space-y-16">
        {/* Breadcrumb Nav */}
        <nav
          className="flex items-center gap-2 text-xs font-semibold text-slate-500 max-w-6xl mx-auto"
          aria-label="Breadcrumb"
        >
          <Link
            to={ROUTES.LANDING}
            className="hover:text-[#84C163] transition-colors"
          >
            Beranda
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-800">Tutorial &amp; Video Panduan</span>
        </nav>

        {/* Hero Header Khusus Halaman Tutorial */}
        <div
          className="text-center space-y-4 max-w-4xl mx-auto"
          data-aos="fade-up"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#84C163]/15 border border-[#84C163]/30 text-[#6ea64e] text-xs font-bold tracking-wide uppercase">
            <BookOpen className="w-3.5 h-3.5 text-[#84C163]" />
            <span>PUSAT PANDUAN &amp; VIDEO TUTORIAL</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Kuasai Penggunaan Teratur.Id <br className="hidden sm:block" />
            <span className="text-[#84C163]">Hanya dalam Hitungan Menit</span>
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
            Panduan komprehensif berformat interaktif untuk membantu Anda dan
            tim kasir mengoperasikan POS, memotong stok bahan baku otomatis,
            mengelola resep HPP, serta menganalisis laporan bisnis F&amp;B.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-700 pt-2">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#84C163]" />
              Video Interaktif 4 Bab
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#84C163]" />
              Cocok untuk Kasir &amp; Owner
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#84C163]" />
              Dukungan Tim Teknis 24/7
            </span>
          </div>
        </div>

        {/* Pemutar Video Tutorial Interaktif */}
        <VideoTutorialSection
          showSectionHeader={false}
          standalone={true}
          className="mt-2"
        />

        {/* 4 Langkah Mudah Memulai */}
        <section className="max-w-6xl mx-auto space-y-8" data-aos="fade-up">
          <div className="text-center space-y-2">
            <span className="text-[10px] sm:text-xs font-bold text-[#84C163] uppercase tracking-wider bg-[#84C163]/10 px-3 py-1 rounded-full">
              WORKFLOW CEPAT
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              4 Langkah Cepat Menuju Operasional Bebas Pusing
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
              Ikuti alur praktis ini agar seluruh sistem kasir dan inventaris
              Anda langsung terhubung siap pakai.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {STEP_GUIDES.map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs hover:shadow-md hover:border-[#84C163]/40 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-slate-300 group-hover:text-[#84C163] transition-colors">
                      {item.step}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      {item.highlight}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Modul Pembelajaran Tambahan */}
        <section
          className="max-w-6xl mx-auto bg-linear-to-br from-slate-900 via-neutral-900 to-slate-950 text-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-xl"
          data-aos="fade-up"
        >
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8 border-b border-white/10 pb-6">
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-[#84C163] tracking-widest uppercase bg-[#84C163]/15 px-2.5 py-1 rounded">
                KURIKULUM SISTEM TERATUR
              </span>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight">
                Topik Pelatihan Utama untuk Tim Anda
              </h3>
            </div>
            <Link
              to={ROUTES.BANTUAN}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#84C163] hover:text-[#72ad52] transition-colors"
            >
              <span>Lihat Dokumentasi &amp; Tanya Jawab</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {TUTORIAL_MODULES.map((mod, idx) => {
              const IconComp = mod.icon;
              return (
                <div
                  key={idx}
                  className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 flex items-start gap-4 hover:bg-white/[0.08] transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#84C163]/20 text-[#84C163] flex items-center justify-center shrink-0">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-white">
                      {mod.title}
                    </h4>
                    <p className="text-xs text-neutral-300 leading-relaxed">
                      {mod.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Banner Bantuan Langsung */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Headphones className="w-4 h-4" />
              </div>
              <p className="text-xs text-neutral-300 font-medium">
                Butuh panduan tatap muka langsung atau pelatihan staf outlet
                Anda?
              </p>
            </div>
            <Link
              to={ROUTES.KONTAK}
              className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#84C163] hover:bg-[#72ad52] text-white font-bold text-xs transition-colors text-center shadow-md shadow-[#84C163]/20"
            >
              Jadwalkan Demo &amp; Pelatihan
            </Link>
          </div>
        </section>

        {/* PreFooter & CTA Section */}
        <PreFooter />
        <CTASection />
      </div>
    </UsersLayout>
  );
};

export default TutorialPage;
