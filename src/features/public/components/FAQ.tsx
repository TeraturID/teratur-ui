import React, { useState } from "react";

// Data FAQ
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
    <section id="faq" className="w-full bg-transparent flex flex-col justify-center items-center px-2 sm:px-6 py-12 sm:py-16">
      <div className="max-w-3xl w-full">
        <h2
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-10 md:mb-12 tracking-tight text-slate-900"
          data-reveal
        >
          Hal yang Sering Ditanyakan
        </h2>
        <div className="space-y-3 sm:space-y-4">
          {faqData.map((item, index) => {
            const isOpen = openIndexes.includes(index);
            return (
              <div
                key={index}
                data-reveal
                data-reveal-delay={String(index * 55)}
                className="bg-softbg p-4 sm:p-5 md:p-6 rounded-2xl border border-slate-100 shadow-sm transition-[translate,border-color,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:border-[#84C163]/25 hover:shadow-md active:translate-y-0 focus-within:border-[#84C163]/30 focus-within:ring-2 focus-within:ring-[#84C163]/20"
              >
                {/* Tombol pertanyaan */}
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="w-full font-semibold text-base sm:text-lg flex justify-between items-center gap-4 outline-none text-textdark text-left"
                >
                  <span className="flex-1 break-words">{item.question}</span>
                  <span
                    className={`text-white bg-[#84C163] p-1.5 sm:p-2 rounded-full transition-transform duration-300 ease-out flex-shrink-0 text-xs ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                  >
                    ▼
                  </span>
                </button>

                {/* Konten jawaban */}
                <div
                  className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <p className="text-textlight mt-3 sm:mt-4 leading-relaxed pr-2 sm:pr-8 text-sm sm:text-base break-words">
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

