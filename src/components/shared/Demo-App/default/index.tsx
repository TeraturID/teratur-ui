import React from "react";

const DemoApp: React.FC = () => {
  return (
    <section
      id="demo"
      className="min-h-screen w-full snap-start snap-always bg-softbg flex flex-col justify-center items-center px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-20"
    >
      <div className="max-w-5xl w-full text-center space-y-6 sm:space-y-8">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
          Rasakan Alurnya
        </h2>
        <p className="text-textlight text-base sm:text-lg">
          Tonton cuplikan singkat bagaimana aplikasi ini menyederhanakan hari
          Anda.
        </p>
        <div className="w-full h-[40vh] sm:h-[50vh] md:h-[65vh] bg-white rounded-2xl sm:rounded-[2rem] p-2 sm:p-3 shadow-2xl shadow-slate-200 border border-slate-100 flex items-center justify-center relative overflow-hidden group cursor-pointer">
          <div className="w-full h-full rounded-xl sm:rounded-[1.5rem] overflow-hidden relative">
            <img
              src="https://images.unsplash.com/photo-1556742111-a301076d9d18?q=80&w=1200&auto=format&fit=crop"
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition duration-500"
              alt="Video Demo"
            />
            <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition duration-500"></div>
          </div>
          {/* Tombol Play */}
          <div className="absolute w-14 h-14 sm:w-20 sm:h-20 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition duration-300">
            <svg
              className="w-6 h-6 sm:w-8 sm:h-8 text-primary translate-x-0.5 sm:translate-x-1"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M3 22v-20l18 10-18 10z" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoApp;
