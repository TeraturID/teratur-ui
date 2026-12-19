import React from "react";
import { ArrowRight } from "lucide-react";

export const WorkflowSection: React.FC = () => {
  return (
    <section id="inventory" className="py-10 sm:py-16 border-t border-slate-100">
      <div
        className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 px-4"
        data-reveal="fade-up"
      >
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 leading-tight">
          Journey Bisnis Teratur.Id <br className="hidden sm:block" />
          Made Simple!
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
          Hanya butuh 3 langkah sederhana untuk mentransformasi operasional outlet Anda menjadi rapi dan terukur.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-8 items-stretch">
        {/* Step 1 */}
        <div
          className="bg-slate-50 rounded-2xl p-6 flex flex-col justify-between items-start border border-slate-100 transition-[background-color,border-color,box-shadow,translate] duration-300 ease-out hover:-translate-y-1 hover:border-[#84C163]/20 hover:bg-white hover:shadow-md"
          data-reveal="fade-up"
          data-reveal-delay="0"
        >
          <div className="mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#84C163]/15 text-[#609942] flex items-center justify-center mb-4 font-bold text-base">
              1
            </div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1">
              Input Bahan &amp; Resep HPP Menu
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Daftarkan bahan baku (kopi, gula, susu, cup) lalu hubungkan ke resep produk untuk kalkulasi otomatis nilai modal &amp; HPP.
            </p>
          </div>
        </div>

        {/* Step 2 (Active Step Highlight) */}
        <div
          className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-6 flex flex-col justify-between items-start shadow-xl relative overflow-hidden w-full border border-slate-700 transition-[box-shadow,translate] duration-300 ease-out hover:-translate-y-1 hover:shadow-2xl"
          data-reveal="fade-up"
          data-reveal-delay="80"
        >
          <div className="relative z-10 mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#84C163] flex items-center justify-center mb-4 font-bold text-base text-white shadow-md">
              2
            </div>
            <h3 className="text-lg sm:text-xl font-bold mb-2 text-white">
              Transaksi Kasir &amp; Auto Stock Deduct
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Kasir memproses pesanan dengan pencatatan shift. Stok bahan terpotong presisi otomatis tanpa input manual lagi.
            </p>
          </div>
          <a
            href="#simulasi"
            className="text-xs font-bold text-[#84C163] hover:text-[#72ad52] underline underline-offset-4 tracking-wider flex items-center gap-1 relative z-10"
          >
            COBA SIMULASI KASIR LIVE
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Step 3 */}
        <div
          className="bg-slate-50 rounded-2xl p-6 flex flex-col justify-between items-start border border-slate-100 transition-[background-color,border-color,box-shadow,translate] duration-300 ease-out hover:-translate-y-1 hover:border-[#84C163]/20 hover:bg-white hover:shadow-md"
          data-reveal="fade-up"
          data-reveal-delay="160"
        >
          <div className="mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#84C163]/15 text-[#609942] flex items-center justify-center mb-4 font-bold text-base">
              3
            </div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1">
              Pantau Net Profit &amp; JIT
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Pantau omset, COGS, Laba Bersih real-time, serta rekomendasi belanja bahan Just In Time (JIT) sebelum stok habis.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

