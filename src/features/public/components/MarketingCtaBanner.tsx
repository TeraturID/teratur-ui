import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";

interface MarketingCtaBannerProps {
  tag: string;
  title: string;
  description: string;
  showLoginLink?: boolean;
}

export const MarketingCtaBanner: React.FC<MarketingCtaBannerProps> = ({
  tag,
  title,
  description,
  showLoginLink = false,
}) => {
  return (
    <div
      className="bg-gradient-to-br from-slate-900 via-slate-800 to-[#1E293B] rounded-3xl p-10 sm:p-14 text-white text-center space-y-5 border border-slate-700 shadow-xl"
      data-reveal
    >
      <span className="inline-block text-[10px] font-extrabold text-[#84C163] uppercase tracking-widest bg-[#84C163]/10 px-3 py-1 rounded-full border border-[#84C163]/30">
        {tag}
      </span>
      <h3 className="text-2xl sm:text-3xl font-black">{title}</h3>
      <p className="text-slate-300 text-sm max-w-lg mx-auto">{description}</p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link
          to={ROUTES.AUTH.REGISTER}
          className="bg-[#84C163] hover:bg-[#72ad52] text-white font-extrabold text-sm px-8 py-4 rounded-xl transition shadow-lg shadow-[#84C163]/30 active:scale-[0.98] flex items-center gap-2"
        >
          Mulai Uji Coba Gratis <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to={ROUTES.KONTAK}
          className="bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-6 py-4 rounded-xl border border-white/20 transition flex items-center gap-2"
        >
          Jadwalkan Demo
        </Link>
      </div>
      {showLoginLink && (
        <p className="text-slate-400 text-xs">
          Sudah bergabung?{" "}
          <Link
            to={ROUTES.AUTH.LOGIN}
            className="text-[#84C163] font-bold hover:underline"
          >
            Masuk ke Dashboard
          </Link>
        </p>
      )}
    </div>
  );
};
