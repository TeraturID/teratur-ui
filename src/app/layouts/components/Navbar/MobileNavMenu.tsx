import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import { NAV_LINKS } from "./navLinks";

interface MobileNavMenuProps {
  open: boolean;
  onNavigate: () => void;
}

export const MobileNavMenu: React.FC<MobileNavMenuProps> = ({
  open,
  onNavigate,
}) => (
  <div
    id="mobile-navigation"
    aria-hidden={!open}
    inert={!open}
    className={`lg:hidden bg-white/95 backdrop-blur-2xl rounded-2xl p-4 mt-2 shadow-2xl border border-slate-200/90 flex flex-col space-y-1 text-slate-700 origin-top transition-[opacity,translate,scale,visibility] duration-300 ease-out max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain ${
      open
        ? "visible opacity-100 translate-y-0 scale-100 pointer-events-auto"
        : "invisible opacity-0 -translate-y-2 scale-[0.98] pointer-events-none"
    }`}
  >
    {NAV_LINKS.map((item, index) => {
      const isLast = index === NAV_LINKS.length - 1;
      return (
        <Link
          key={item.label}
          to={item.to}
          onClick={onNavigate}
          className={`flex items-center justify-between py-3 px-3.5 rounded-xl text-sm transition-[color,background-color,translate,scale] duration-200 shrink-0 active:scale-[0.99] ${
            !isLast ? "border-b" : ""
          } ${
            item.live
              ? "bg-[#84C163]/10 text-[#558637] border-[#84C163]/20 font-bold"
              : "hover:bg-slate-50 border-slate-100/90 hover:translate-x-0.5 font-semibold"
          }`}
        >
          <span className="flex items-center gap-2">
            {item.live && (
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            )}
            {item.label}
          </span>
          <ChevronRight
            className={`w-4 h-4 transition-transform duration-200 ${item.live ? "text-[#84C163]" : "text-slate-400"}`}
          />
        </Link>
      );
    })}

    <div className="pt-3 border-t border-slate-200/90 flex flex-col gap-2.5 shrink-0">
      <Link
        to={ROUTES.AUTH.LOGIN}
        onClick={onNavigate}
        className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold py-3 rounded-xl w-full text-center transition-[background-color,translate,scale] duration-200 shadow-sm flex items-center justify-center leading-none active:scale-[0.99]"
      >
        <span>Masuk</span>
      </Link>
      <Link
        to={ROUTES.AUTH.REGISTER}
        onClick={onNavigate}
        className="bg-slate-900 hover:bg-[#84C163] text-white text-sm font-bold py-3 rounded-xl w-full text-center transition-[background-color,translate,scale] duration-200 shadow-sm flex items-center justify-center gap-2 leading-none active:scale-[0.99]"
      >
        <span>Coba Gratis</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  </div>
);
