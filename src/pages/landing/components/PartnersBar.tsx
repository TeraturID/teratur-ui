import React from "react";
// import { Star } from "lucide-react";

const PartnersBar: React.FC = () => {
  return (
    <section
      className="py-6 sm:py-10 border-b border-slate-100 overflow-hidden"
      data-aos="fade-up"
    >
      <div className="flex flex-wrap sm:flex-nowrap items-center justify-center lg:justify-between gap-4 sm:gap-8 text-slate-600 font-semibold text-xs sm:text-sm hide-scrollbar overflow-x-auto pb-2">
        {/* <div className="flex items-center space-x-1.5 font-bold text-slate-800 text-xs sm:text-sm whitespace-nowrap shrink-0">
          <div className="flex items-center text-amber-400 gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <span className="ml-1 text-slate-700">Terpercaya di 1.500+ Outlet F&amp;B &amp; Retail</span>
        </div> */}
        <span className="hover:text-[#84C163] transition-colors cursor-pointer shrink-0">
          QRIS Instant Dinamis
        </span>
        <span className="hover:text-[#84C163] transition-colors cursor-pointer shrink-0">
          Bank BCA &amp; Mandiri
        </span>
        <span className="hover:text-[#84C163] transition-colors cursor-pointer shrink-0">
          GoPay &amp; OVO
        </span>
        <span className="hover:text-[#84C163] transition-colors cursor-pointer shrink-0 hidden sm:inline">
          ShopeePay &amp; EDC
        </span>
      </div>
    </section>
  );
};

export default PartnersBar;
