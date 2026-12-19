import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Plus } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";

const faqData = [
  {
    question: "Apakah tetap bisa digunakan jika internet mati?",
    answer:
      "Tentu. TERATUR dilengkapi mode offline-first. Staf Anda tetap bisa melayani pelanggan, dan data akan otomatis disinkronkan ke cloud saat koneksi internet kembali normal.",
  },
  {
    question: "Berapa lama proses setup awal?",
    answer:
      "Sangat cepat. Berkat antarmuka yang intuitif, Anda dapat mengimpor menu, mengatur harga, dan mulai berjualan hanya dalam waktu kurang dari 15 menit.",
  },
  {
    question: "Apakah bisa dipantau dari smartphone?",
    answer:
      "Bisa. Kami memiliki aplikasi dashboard khusus owner (Pemilik) yang memungkinkan Anda memantau laporan penjualan secara real-time langsung dari genggaman Anda.",
  },
  {
    question: "Bagaimana cara kerja Re-Order Point (ROP)?",
    answer:
      "Sistem menghitung konsumsi bahan harian dikali estimasi lead time supplier. Saat stok menyentuh batas kritis, Teratur.Id mengirim notifikasi untuk melakukan pemesanan ulang sebelum bahan habis.",
  },
  {
    question: "Apakah mendukung resep bahan baku (BOM)?",
    answer:
      "Mendukung. Setiap menu dapat dihubungkan ke resepnya. Contoh: 1 cup Es Kopi Susu otomatis memotong 18 gram kopi, 120 ml susu, dan 15 ml gula aren dari persediaan.",
  },
  {
    question: "Perangkat kasir apa saja yang kompatibel?",
    answer:
      "Tablet Android, iPad, laptop Windows/Mac, printer thermal Bluetooth/USB/LAN, barcode scanner 2D, dan laci kasir standar. Semua terintegrasi plug and play dengan aplikasi Teratur.Id.",
  },
];

export const FAQ: React.FC = () => {
  const [openIndexes, setOpenIndexes] = useState<number[]>([]);

  const toggleFAQ = (index: number) => {
    setOpenIndexes((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  };

  return (
    <section id="faq" className="public-section bg-[#f7f6f5]">
      <div className="public-container grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4" data-reveal="fade-up">
          <span className="public-eyebrow text-[#006aff]">FAQ</span>
          <h2 className="public-h2 mt-4">Hal yang Sering Ditanyakan</h2>
          <p className="public-body mt-5 max-w-sm">
            Masih punya pertanyaan lain? Lihat pusat bantuan atau hubungi tim
            kami langsung.
          </p>
          <div className="mt-6 flex flex-col items-start gap-3">
            <Link to={ROUTES.BANTUAN} className="site-link">
              Kunjungi Pusat Bantuan
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link to={ROUTES.KONTAK} className="site-link">
              Hubungi tim kami
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="border-t border-black/10 lg:col-span-8">
          {faqData.map((item, index) => {
            const isOpen = openIndexes.includes(index);
            return (
              <div
                key={item.question}
                data-reveal="fade-up"
                data-reveal-delay={String(index * 45)}
                className="border-b border-black/10"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-5 py-5 text-left sm:py-6"
                >
                  <span className="flex items-start gap-4">
                    <span className="mt-1 font-mono text-[0.66rem] text-black/35">
                      0{index + 1}
                    </span>
                    <span className="text-[0.94rem] font-semibold leading-snug text-[#030303] sm:text-[1.04rem]">
                      {item.question}
                    </span>
                  </span>
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color,color] duration-300 ${
                      isOpen
                        ? "rotate-45 border-[#006aff] bg-[#006aff] text-white"
                        : "border-black/15 text-[#030303]"
                    }`}
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                </button>

                <div
                  className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-6 text-[0.86rem] leading-relaxed text-[#5f5f5f] sm:pl-9">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
