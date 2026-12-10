import React from "react";

interface props {}

const FeatureDua: React.FC<props> = () => {
  return (
    <div className="w-full">
      <section className="min-h-fit w-full flex items-center justify-center px-4 sm:px-8 md:px-16 lg:px-24 py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row-reverse items-center gap-8 sm:gap-12 lg:gap-16 w-full">
          {/* Konten teks */}
          <div className="flex-1 space-y-4 sm:space-y-6 text-center md:text-left">
            <div className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-[#84C163]/15 text-[#84C163] border border-[#84C163]/30 text-[10px] sm:text-xs font-extrabold tracking-wide uppercase">
              02 • Pantau Kapan Saja
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight text-slate-900">
              Analitik Visual <br className="hidden sm:block" />
              yang Menenangkan
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl mx-auto md:mx-0">
              Pahami kesehatan finansial bisnis Anda melalui dashboard analitik
              yang dirancang dengan warna-warna lembut dan grafik yang mudah
              dicerna, bukan sekadar tabel angka yang kaku.
            </p>
          </div>

          {/* Gambar */}
          <div className="flex-1 w-full h-[35vh] sm:h-[45vh] md:h-[50vh] lg:h-[55vh] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/50 border border-slate-100 relative group">
            <img
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop"
              alt="Analytics"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default FeatureDua;
