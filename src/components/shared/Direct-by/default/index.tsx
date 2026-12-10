import React from "react";
import { FreatureSatu } from "../../Feature-1";

const DirectBy: React.FC = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      <section className="min-h-fit w-full flex flex-col justify-center px-4 sm:px-8 md:px-16 lg:px-24 bg-softbg relative overflow-hidden pt-20 sm:pt-24 lg:pt-28 pb-8 sm:pb-12">
        {/* Ornamen gradien dekoratif */}
        <div className="pointer-events-none absolute -left-20 top-0 h-48 sm:h-64 w-48 sm:w-64 rounded-full bg-[#84C163]/10 blur-3xl"></div>
        <div className="pointer-events-none absolute -right-20 bottom-0 h-48 sm:h-72 w-48 sm:w-72 rounded-full bg-[#84C163]/10 blur-3xl"></div>

        {/* Bar marquee atas */}
        <div className="absolute top-0 left-0 w-full h-16 bg-white/60 backdrop-blur-md border-b border-slate-200/50 z-20 flex items-center overflow-hidden">
          <div className="absolute inset-y-0 left-0 w-12 sm:w-16 md:w-32 bg-gradient-to-r from-white/90 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-12 sm:w-16 md:w-32 bg-gradient-to-l from-white/90 to-transparent z-10 pointer-events-none"></div>

          <div className="flex animate-marquee whitespace-nowrap items-center w-max">
            <div className="flex items-center space-x-8 sm:space-x-12 md:space-x-24 px-4 sm:px-6 md:px-12">
              <span className="text-base sm:text-lg md:text-xl font-serif font-bold text-slate-400">
                PAGI SORE
              </span>
              <span className="text-base sm:text-lg md:text-xl italic font-semibold text-slate-400">
                Bittersweet
              </span>
              <span className="text-base sm:text-lg md:text-xl font-sans font-black italic text-slate-400">
                XL axiata
              </span>
              <span className="text-base sm:text-lg md:text-xl font-sans font-black text-slate-400 tracking-tighter">
                Unilever
              </span>
              <span className="text-base sm:text-lg md:text-xl font-sans font-black text-slate-400">
                janji jiwa
              </span>
              <span className="text-base sm:text-lg md:text-xl font-sans font-medium text-slate-400 tracking-widest">
                THE FOOD
              </span>
            </div>
            {/* Salinan kedua untuk loop tak terputus */}
            <div className="flex items-center space-x-8 sm:space-x-12 md:space-x-24 px-4 sm:px-6 md:px-12">
              <span className="text-base sm:text-lg md:text-xl font-serif font-bold text-slate-400">
                PAGI SORE
              </span>
              <span className="text-base sm:text-lg md:text-xl italic font-semibold text-slate-400">
                Bittersweet
              </span>
              <span className="text-base sm:text-lg md:text-xl font-sans font-black italic text-slate-400">
                XL axiata
              </span>
              <span className="text-base sm:text-lg md:text-xl font-sans font-black text-slate-400 tracking-tighter">
                Unilever
              </span>
              <span className="text-base sm:text-lg md:text-xl font-sans font-black text-slate-400">
                janji jiwa
              </span>
              <span className="text-base sm:text-lg md:text-xl font-sans font-medium text-slate-400 tracking-widest">
                THE FOOD
              </span>
            </div>
          </div>
        </div>

        {/* Kontainer untuk FreatureSatu */}
        <div className="w-full max-w-7xl mx-auto flex-1 flex items-center">
          <FreatureSatu />
        </div>
      </section>
    </>
  );
};

export default DirectBy;
