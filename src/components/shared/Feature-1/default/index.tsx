import React from "react";

const FreatureSatu: React.FC = () => {
  return (
    <div className="w-full">
      <section
        id="fitur"
        className="min-h-screen w-full flex items-center justify-center px-4 sm:px-8 md:px-16 lg:px-24 py-16 sm:py-20 lg:py-24 bg-softbg"
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8 sm:gap-12 lg:gap-16 w-full">
          <div className="flex-1 space-y-4 sm:space-y-6 text-center md:text-left">
            <div className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-[#84C163]/15 text-[#84C163] border border-[#84C163]/30 text-[10px] sm:text-xs font-extrabold tracking-wide uppercase">
              01 • Kemudahan Transaksi
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight text-slate-900">
              Antarmuka Bersih, <br className="hidden sm:block" />
              Pelayanan Cepat
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl mx-auto md:mx-0">
              Desain kasir yang lapang tanpa elemen mengganggu. Proses pesanan
              pelanggan dengan lancar, memberikan senyum di setiap akhir
              transaksi tanpa antrean panjang.
            </p>
          </div>
          <div className="flex-1 w-full h-[35vh] sm:h-[45vh] md:h-[50vh] lg:h-[55vh] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/50 border border-white relative group">
            <div className="absolute inset-0 bg-[#84C163]/10 group-hover:bg-transparent transition duration-500 z-10 pointer-events-none"></div>
            <img
              src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=1000&auto=format&fit=crop"
              alt="POS System"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default FreatureSatu;
