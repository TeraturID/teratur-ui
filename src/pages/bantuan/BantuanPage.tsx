import React, { useState, useEffect } from "react";
import { UsersLayout } from "../../layouts";
import { Seo } from "../../components";
import {
  Search,
  ChevronDown,
  HelpCircle,
  BookOpen,
  ShieldCheck,
  Zap,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "../../router/routes";
import AOS from "aos";
import "aos/dist/aos.css";

const FAQ_ITEMS = [
  {
    category: "Umum & Memulai",
    question:
      "Apakah aplikasi TERATUR tetap bisa digunakan saat koneksi internet mati?",
    answer:
      "Ya, TERATUR dilengkapi teknologi offline-first. Staf Anda tetap bisa memproses transaksi kasir & mencetak struk secara normal. Begitu internet terhubung kembali, semua data transaksi akan otomatis tersinkronisasi ke server cloud.",
  },
  {
    category: "Umum & Memulai",
    question: "Berapa lama waktu yang dibutuhkan untuk setup awal toko?",
    answer:
      "Sangat cepat. Dengan wizard setup intuitif kami, Anda hanya perlu mengunggah daftar produk/menu, mengatur harga, dan Anda sudah siap berjualan kurang dari 15 menit.",
  },
  {
    category: "Stok & Inventaris",
    question: "Bagaimana cara kerja perhitungan Re-Order Point (ROP)?",
    answer:
      "Sistem ROP TERATUR secara otomatis menganalisis konsumsi harian bahan baku Anda dikalikan estimasi waktu pengiriman (lead time) supplier. Ketika stok menyentuh angka kritis, sistem akan memberikan notifikasi otomatis untuk melakukan pemesanan ulang.",
  },
  {
    category: "Stok & Inventaris",
    question:
      "Apakah TERATUR mendukung bahan baku resep (BOM / Bill of Materials)?",
    answer:
      "Sangat mendukung. Anda dapat mendaftarkan resep untuk setiap menu. Contoh: 1 cup Es Kopi Susu otomatis memotong 18gr biji kopi, 120ml susu UHT, dan 15ml gula aren dari persediaan stok Anda.",
  },
  {
    category: "Pembayaran & Hardware",
    question: "Perangkat kasir apa saja yang kompatibel dengan TERATUR?",
    answer:
      "TERATUR mendukung tablet Android, iPad, Laptop/PC Windows/Mac, serta printer thermal Bluetooth/USB/LAN, barcode scanner 2D, dan laci kasir (cash drawer) standar.",
  },
  {
    category: "Pembayaran & Hardware",
    question: "Metode pembayaran apa saja yang didukung?",
    answer:
      "Mendukung pembayaran Tunai, QRIS otomatis (Gopay, OVO, ShopeePay, Dana, BCA, dll), Kartu Debit/Kredit, Transfer Bank, dan e-Wallet.",
  },
];

const BantuanPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    AOS.init({
      duration: 500,
      once: true,
      easing: "ease-out-cubic",
      offset: 20,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const filteredFaqs = FAQ_ITEMS.filter(
    (item) =>
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <UsersLayout>
      <Seo
        title="Pusat Bantuan & FAQ"
        description="Panduan penggunaan Teratur.Id, solusi kendala kasir, stok, QRIS, hardware, dan pertanyaan umum seputar aplikasi POS serta inventory."
        path={ROUTES.BANTUAN}
      />
      <div className="pt-2 sm:pt-4 pb-20 bg-slate-50 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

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
            <span className="text-slate-800">Pusat Bantuan & FAQ</span>
          </nav>

          {/* Header */}
          <div className="text-center space-y-4" data-aos="fade-up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#84C163]/15 text-[#84C163] border border-[#84C163]/30 text-xs font-extrabold uppercase tracking-wider">
              ❓ Pusat Bantuan &amp; FAQ
            </span>
            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
              Bagaimana Kami Bisa Membantu Anda?
            </h1>
            <p className="text-slate-600 text-base sm:text-lg">
              Cari panduan penggunaan, solusi kendala, atau pertanyaan umum
              tentang aplikasi TERATUR.
            </p>

            {/* Input Pencarian */}
            <div className="relative max-w-xl mx-auto pt-4">
              <Search className="w-5 h-5 absolute left-4 top-7 text-slate-400" />
              <input
                type="text"
                placeholder="Cari pertanyaan (contoh: offline, ROP, printer, QRIS)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl shadow-lg text-sm outline-none focus:border-[#84C163] focus:ring-2 focus:ring-[#84C163]/20 transition"
              />
            </div>
          </div>

          {/* Quick Category Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4" data-aos="fade-up">
            {[
              { icon: Zap, label: "Panduan Cepat", desc: "Mulai dari awal" },
              {
                icon: BookOpen,
                label: "Resep & Stok",
                desc: "Setting bahan baku",
              },
              {
                icon: ShieldCheck,
                label: "Keamanan Data",
                desc: "Enkripsi cloud",
              },
              {
                icon: HelpCircle,
                label: "Hardware Kasir",
                desc: "Printer & Scanner",
              },
            ].map((cat, idx) => {
              const IconComp = cat.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-4 rounded-2xl border border-slate-200 text-center hover:border-[#84C163] transition group cursor-pointer"
                >
                  <IconComp className="w-6 h-6 text-[#84C163] mx-auto mb-2 group-hover:scale-110 transition" />
                  <h4 className="text-xs font-extrabold text-slate-900">
                    {cat.label}
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {cat.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Accordion FAQ */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4" data-aos="fade-up">
            <h3 className="text-xl font-black text-slate-900 mb-6">
              Pertanyaan Populer
            </h3>

            {filteredFaqs.length === 0 ? (
              <p className="text-center py-8 text-slate-400 text-sm">
                Tidak ditemukan jawaban untuk kata kunci tersebut.
              </p>
            ) : (
              filteredFaqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={idx}
                    className="border border-slate-100 rounded-2xl overflow-hidden bg-slate-50/50"
                  >
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 hover:text-[#84C163] transition"
                    >
                      <span className="flex-1">{faq.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-400 transition-transform ${isOpen ? "rotate-180 text-[#84C163]" : ""}`}
                      />
                    </button>
                    {isOpen && (
                      <div className="p-4 sm:p-5 pt-0 text-slate-600 text-sm leading-relaxed border-t border-slate-100 bg-white">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Contact Support Banner */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-[#1E293B] rounded-3xl p-8 text-white text-center space-y-4 border border-slate-700 shadow-xl" data-aos="fade-up">
            <h3 className="text-2xl font-black">
              Masih Punya Pertanyaan Lain?
            </h3>
            <p className="text-sm text-slate-300 max-w-lg mx-auto">
              Tim spesialis bantuan pelanggan kami siap mendampingi Anda kapan
              saja.
            </p>
            <Link
              to={ROUTES.KONTAK}
              className="inline-block bg-[#84C163] hover:bg-[#72ad52] text-white font-extrabold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition shadow-lg shadow-[#84C163]/30"
            >
              Hubungi Tim Customer Support
            </Link>
          </div>
        </div>
      </div>
    </UsersLayout>
  );
};

export default BantuanPage;
