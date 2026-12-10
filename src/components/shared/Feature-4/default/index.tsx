import React from "react";

const FeatureEmpat: React.FC = () => {
  return (
    <div className="w-full">
      <section className="min-h-fit w-full flex items-center justify-center px-4 sm:px-8 md:px-16 lg:px-24 py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row-reverse items-center gap-8 sm:gap-12 lg:gap-16 w-full">
          {/* Konten teks */}
          <div className="flex-1 space-y-4 sm:space-y-6 text-center md:text-left">
            <div className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-[#84C163]/15 text-[#84C163] border border-[#84C163]/30 text-[10px] sm:text-xs font-extrabold tracking-wide uppercase">
              04 • Privasi Terjamin
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight text-slate-900">
              Keamanan Data <br className="hidden sm:block" />
              Tanpa Kompromi
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl mx-auto md:mx-0">
              Keamanan tidak harus terlihat rumit. Di balik antarmuka yang
              lembut, kami menanamkan perlindungan enkripsi setara standar
              perbankan untuk menjaga aset digital Anda.
            </p>
          </div>

          {/* Gambar */}
          <div className="flex-1 w-full h-[35vh] sm:h-[45vh] md:h-[50vh] lg:h-[55vh] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/50 border border-slate-100 relative group">
            <img
              src="https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1000&auto=format&fit=crop"
              alt="Security"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default FeatureEmpat;
