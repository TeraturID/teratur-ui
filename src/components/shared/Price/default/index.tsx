import React, { useEffect, useRef } from "react";

const Price: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isPausedRef = useRef<boolean>(false);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const interval = setInterval(() => {
      if (isPausedRef.current) return;

      const maxScrollLeft = container.scrollWidth - container.clientWidth;

      if (container.scrollLeft >= maxScrollLeft - 10) {
        container.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        const cardWidth =
          (container.firstChild as HTMLElement)?.offsetWidth || 300;
        const gap = 32;
        container.scrollBy({ left: cardWidth + gap, behavior: "smooth" });
      }
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="harga"
      className="py-10 sm:py-16 lg:py-20 bg-transparent overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header - Left Aligned */}
        <div className="max-w-3xl mb-8 sm:mb-10 md:mb-12 space-y-2 sm:space-y-3 px-2 sm:px-6">
          <span className="text-[#84C163] font-extrabold uppercase tracking-widest text-[10px] sm:text-xs block">
            // TRANSPARANSI HARGA
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Investasi yang Masuk Akal.
          </h2>
          <p className="text-sm sm:text-base text-slate-500 font-medium max-w-2xl">
            Bebas biaya instalasi tersembunyi. Geser (swipe) untuk melihat
            seluruh paket dan pilih yang paling pas.
          </p>
        </div>

        {/* Container Utama dengan relative */}
        <div className="relative w-full">
          {/* Horizontal Scroll Carousel */}
          <div
            ref={scrollContainerRef}
            onMouseEnter={() => (isPausedRef.current = true)}
            onMouseLeave={() => (isPausedRef.current = false)}
            onTouchStart={() => (isPausedRef.current = true)}
            onTouchEnd={() => (isPausedRef.current = false)}
            className="flex overflow-x-auto gap-4 sm:gap-5 md:gap-6 lg:gap-8 pb-10 sm:pb-12 md:pb-14 lg:pb-16 pt-6 sm:pt-8 px-4 sm:px-6 md:px-8 lg:px-8 snap-x snap-mandatory scroll-smooth w-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {/* 1. Paket Starter */}
            <div className="flex-none w-[85vw] sm:w-[70vw] md:w-[50vw] lg:w-[calc(33.333%-2rem)] snap-start bg-white p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-[2.5rem] border border-slate-200 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col justify-between group">
              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mb-3 sm:mb-4 group-hover:text-[#84C163] transition-colors">
                  Starter
                </h3>
                <p className="text-sm sm:text-base text-slate-500 mb-6 sm:mb-8 min-h-[50px] sm:min-h-[60px]">
                  Usaha F&amp;B kecil yang mulai ingin menata transaksi, stok, dan
                  HPP dasar.
                </p>
                <div className="mb-1 sm:mb-2">
                  <span className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900">
                    Rp 149
                  </span>
                  <span className="text-base sm:text-lg text-slate-400 font-bold">
                    k /outlet/bln
                  </span>
                </div>
                <div className="text-xs sm:text-sm text-[#84C163] font-bold mb-6 sm:mb-8">
                  Tahunan: Rp 1.188.000 (Rp 99k/outlet/bln)
                </div>
                <hr className="border-slate-100 mb-6 sm:mb-8" />
                <ul className="space-y-3 sm:space-y-4 text-sm sm:text-base text-slate-600 font-medium mb-8 sm:mb-10">
                  <li className="flex items-start gap-3">
                    <span className="text-[#84C163] text-lg sm:text-xl">✔</span>{" "}
                    POS, Produk &amp; Laporan
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#84C163] text-lg sm:text-xl">✔</span>{" "}
                    Payment Manual
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#84C163] text-lg sm:text-xl">✔</span>{" "}
                    Inventory Basic &amp; Recipe
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#84C163] text-lg sm:text-xl">✔</span>{" "}
                    COGS Basic &amp; Dashboard
                  </li>
                </ul>
              </div>
              <a
                href="/auth/register"
                className="block w-full bg-slate-100 hover:bg-[#84C163] hover:text-white text-slate-900 text-center py-3 sm:py-4 rounded-full text-base sm:text-lg font-bold transition-all duration-300 mt-auto shadow-sm"
              >
                Pilih Starter
              </a>
            </div>

            {/* 2. Paket Growth (Highlighted) */}
            <div className="flex-none w-[85vw] sm:w-[70vw] md:w-[50vw] lg:w-[calc(33.333%-2rem)] snap-start bg-slate-900 p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-[2.5rem] relative shadow-2xl hover:shadow-[0_20px_50px_rgba(132,193,99,0.3)] hover:-translate-y-2 transition-all duration-500 flex flex-col justify-between border-2 border-[#84C163] transform lg:-translate-y-4">
              <div className="absolute -top-3 sm:-top-4 left-1/2 transform -translate-x-1/2 bg-[#84C163] text-white px-4 sm:px-6 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-xs font-black uppercase tracking-widest shadow-lg shadow-emerald-500/30 whitespace-nowrap">
                Paling Populer
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-white mb-3 sm:mb-4">
                  Growth
                </h3>
                <p className="text-sm sm:text-base text-slate-400 mb-6 sm:mb-8 min-h-[50px] sm:min-h-[60px]">
                  Coffee shop, dessert shop, bakery kecil, dan F&amp;B multi-SKU.
                </p>
                <div className="mb-1 sm:mb-2">
                  <span className="text-3xl sm:text-4xl md:text-5xl font-black text-white">
                    Rp 349
                  </span>
                  <span className="text-base sm:text-lg text-slate-500 font-bold">
                    k /outlet/bln
                  </span>
                </div>
                <div className="text-xs sm:text-sm text-[#84C163] font-bold mb-6 sm:mb-8">
                  Tahunan: Rp 3.588.000 (Rp 299k/outlet/bln)
                </div>
                <hr className="border-slate-800 mb-6 sm:mb-8" />
                <ul className="space-y-3 sm:space-y-4 text-sm sm:text-base text-slate-300 font-medium mb-8 sm:mb-10">
                  <li className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 sm:mb-2">
                    Semua fitur Starter +
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#84C163] text-lg sm:text-xl">✔</span>{" "}
                    Inventory Adv &amp; Opname
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#84C163] text-lg sm:text-xl">✔</span>{" "}
                    Waste Log &amp; ROP
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#84C163] text-lg sm:text-xl">✔</span>{" "}
                    Supplier &amp; Margin SKU
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#84C163] text-lg sm:text-xl">✔</span>{" "}
                    Laba Rugi &amp; Dashboard
                  </li>
                </ul>
              </div>
              <a
                href="/auth/register"
                className="block w-full bg-[#84C163] hover:bg-[#72ad52] text-white text-center py-3 sm:py-4 rounded-full text-base sm:text-lg font-bold transition-all duration-300 mt-auto shadow-[0_4px_20px_rgba(132,193,99,0.4)]"
              >
                Pilih Growth
              </a>
            </div>

            {/* 3. Paket Pro */}
            <div className="flex-none w-[85vw] sm:w-[70vw] md:w-[50vw] lg:w-[calc(33.333%-2rem)] snap-start bg-white p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-[2.5rem] border border-slate-200 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col justify-between group">
              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mb-3 sm:mb-4 group-hover:text-[#84C163] transition-colors">
                  Pro
                </h3>
                <p className="text-sm sm:text-base text-slate-500 mb-6 sm:mb-8 min-h-[50px] sm:min-h-[60px]">
                  Bakery, frozen food, katering produksi, produsen makanan, &amp;
                  small chain.
                </p>
                <div className="mb-1 sm:mb-2">
                  <span className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900">
                    Rp 699
                  </span>
                  <span className="text-base sm:text-lg text-slate-400 font-bold">
                    k /outlet/bln
                  </span>
                </div>
                <div className="text-xs sm:text-sm text-[#84C163] font-bold mb-6 sm:mb-8">
                  Tahunan: Rp 7.188.000 (Rp 599k/outlet/bln)
                </div>
                <hr className="border-slate-100 mb-6 sm:mb-8" />
                <ul className="space-y-3 sm:space-y-4 text-sm sm:text-base text-slate-600 font-medium mb-8 sm:mb-10">
                  <li className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 sm:mb-2">
                    Semua fitur Growth +
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#84C163] text-lg sm:text-xl">✔</span>{" "}
                    Batch Costing &amp; Purchasing
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#84C163] text-lg sm:text-xl">✔</span>{" "}
                    Order &amp; Workflow Produksi
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#84C163] text-lg sm:text-xl">✔</span>{" "}
                    Arus Kas &amp; Posisi Uang
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#84C163] text-lg sm:text-xl">✔</span>{" "}
                    Ringkasan Kas &amp; Approval
                  </li>
                </ul>
              </div>
              <a
                href="/auth/register"
                className="block w-full bg-slate-100 hover:bg-[#84C163] hover:text-white text-slate-900 text-center py-3 sm:py-4 rounded-full text-base sm:text-lg font-bold transition-all duration-300 mt-auto shadow-sm"
              >
                Pilih Pro
              </a>
            </div>

            {/* 4. Paket Business */}
            <div className="flex-none w-[85vw] sm:w-[70vw] md:w-[50vw] lg:w-[calc(33.333%-2rem)] snap-start bg-white p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-[2.5rem] border border-slate-200 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col justify-between group">
              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mb-3 sm:mb-4 group-hover:text-[#84C163] transition-colors">
                  Business
                </h3>
                <p className="text-sm sm:text-base text-slate-500 mb-6 sm:mb-8 min-h-[50px] sm:min-h-[60px]">
                  Multioutlet skala menengah (3 sampai 20 outlet).
                </p>
                <div className="mb-1 sm:mb-2">
                  <span className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900">
                    Rp 1.2M
                  </span>
                  <span className="text-base sm:text-lg text-slate-400 font-bold">
                    /outlet/bln
                  </span>
                </div>
                <div className="text-xs sm:text-sm text-[#84C163] font-bold mb-6 sm:mb-8">
                  Tahunan: Rp 11.988.000 (Rp 999k/outlet/bln)
                </div>
                <hr className="border-slate-100 mb-6 sm:mb-8" />
                <ul className="space-y-3 sm:space-y-4 text-sm sm:text-base text-slate-600 font-medium mb-8 sm:mb-10">
                  <li className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 sm:mb-2">
                    Semua fitur Pro +
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#84C163] text-lg sm:text-xl">✔</span>{" "}
                    Multioutlet &amp; Konsolidasi
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#84C163] text-lg sm:text-xl">✔</span>{" "}
                    Role Advanced &amp; API
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#84C163] text-lg sm:text-xl">✔</span>{" "}
                    Dashboard Multi-cabang
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#84C163] text-lg sm:text-xl">✔</span>{" "}
                    Onboarding Spesial
                  </li>
                </ul>
              </div>
              <a
                href="/auth/register"
                className="block w-full bg-slate-100 hover:bg-[#84C163] hover:text-white text-slate-900 text-center py-3 sm:py-4 rounded-full text-base sm:text-lg font-bold transition-all duration-300 mt-auto shadow-sm"
              >
                Pilih Business
              </a>
            </div>

            {/* 5. Paket Enterprise */}
            <div className="flex-none w-[85vw] sm:w-[70vw] md:w-[50vw] lg:w-[calc(33.333%-2rem)] snap-start bg-slate-800 p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-[2.5rem] shadow-xl border border-slate-700 hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)] hover:-translate-y-2 transition-all duration-500 flex flex-col justify-between">
              <div>
                <span className="inline-block bg-[#84C163]/20 text-[#84C163] border border-[#84C163]/30 px-3 sm:px-4 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-3 sm:mb-4">
                  Skala Besar
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-white mb-3 sm:mb-4">
                  Enterprise
                </h3>
                <p className="text-sm sm:text-base text-slate-400 mb-6 sm:mb-8 min-h-[50px] sm:min-h-[60px]">
                  Franchise atau grup F&amp;B besar dengan kustomisasi operasional
                  penuh.
                </p>
                <div className="mb-1 sm:mb-2">
                  <span className="text-3xl sm:text-4xl md:text-5xl font-black text-white">
                    Custom
                  </span>
                </div>
                <div className="text-xs sm:text-sm text-slate-500 font-semibold mb-6 sm:mb-8">
                  Berdasarkan volume &amp; kebutuhan
                </div>
                <hr className="border-slate-700 mb-6 sm:mb-8" />
                <ul className="space-y-3 sm:space-y-4 text-sm sm:text-base text-slate-300 font-medium mb-8 sm:mb-10">
                  <li className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 sm:mb-2">
                    Benefit Eksklusif
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#84C163] text-lg sm:text-xl">✔</span>{" "}
                    SLA Premium 99.9%
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#84C163] text-lg sm:text-xl">✔</span>{" "}
                    Integrasi Sistem Eksternal
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#84C163] text-lg sm:text-xl">✔</span>{" "}
                    Custom Workflow Produksi
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#84C163] text-lg sm:text-xl">✔</span>{" "}
                    Account Manager Pribadi
                  </li>
                </ul>
              </div>
              <a
                href="/kontak"
                className="block w-full bg-white hover:bg-slate-200 text-slate-900 text-center py-3 sm:py-4 rounded-full text-base sm:text-lg font-bold transition-all duration-300 mt-auto shadow-md"
              >
                Hubungi Sales
              </a>
            </div>
          </div>
        </div>

        {/* Helper text interaktif */}
        <div className="mt-6 sm:mt-8 text-center flex flex-col items-center justify-center space-y-2 text-slate-400">
          <div className="flex items-center gap-3 sm:gap-4 animate-pulse">
            <span className="text-xl sm:text-2xl text-[#84C163]">←</span>
            <span className="text-[10px] sm:text-sm font-medium uppercase tracking-widest">
              Geser Otomatis Aktif
            </span>
            <span className="text-xl sm:text-2xl text-[#84C163]">→</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Price;
