import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";
import { IloveTeraturLogo } from "@/shared/assets";
import { ROUTES } from "@/shared/constants/routes";
import { useIsScrolled } from "@/shared/hooks/useIsScrolled";
import { MobileNavMenu } from "./MobileNavMenu";
import { NAV_LINKS } from "./navLinks";

const navLinkClass =
  "px-2 xl:px-2.5 py-1.5 rounded-full hover:bg-slate-100/90 hover:text-[#84C163] transition-[color,background-color,translate,scale] duration-200 hover:-translate-y-px active:scale-95 whitespace-nowrap";

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isScrolled = useIsScrolled();

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="fixed top-2 sm:top-3.5 inset-x-0 z-50 w-full max-w-[1400px] mx-auto px-2 sm:px-4 md:px-6 transition-all duration-300">
      <div
        className={`backdrop-blur-xl border rounded-2xl sm:rounded-full px-3.5 sm:px-5 lg:px-6 py-2 sm:py-2.5 flex items-center justify-between transition-[background-color,border-color,box-shadow] duration-300 ease-out ${
          isScrolled
            ? "bg-white/90 border-slate-200 shadow-lg shadow-slate-900/[0.06]"
            : "bg-white/95 border-slate-200/80 shadow-md shadow-slate-900/5"
        }`}
      >
        {/* Logo Brand & Status Badge */}
        <Link
          to={ROUTES.LANDING}
          className="flex items-center gap-2.5 xl:gap-3 group shrink-0"
        >
          <div className="w-8.5 h-8.5 sm:w-10 sm:h-10 rounded-xl shadow-sm flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <img
              src={IloveTeraturLogo}
              alt="Teratur Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-base sm:text-lg xl:text-xl tracking-tight text-slate-900 leading-none">
                Teratur<span className="text-[#84C163]">.Id</span>
              </span>
            </div>
            <span className="text-[10px] text-slate-400 font-medium leading-tight mt-0.5 hidden sm:block">
              Cashier, Inventory &amp; Financial System
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Items */}
        <nav className="hidden lg:flex items-center space-x-0.5 xl:space-x-1 text-[11px] xl:text-[12.5px] font-semibold text-slate-700 tracking-normal leading-normal">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className={`${navLinkClass} ${item.desktopOnly ? "hidden xl:inline-flex" : "inline-flex"} ${item.live ? "items-center gap-1.5" : ""}`}
            >
              <span>{item.label}</span>
              {item.live && (
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                </span>
              )}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-2 xl:gap-3 shrink-0">
          <div className="h-4 w-px bg-slate-200/90 hidden lg:block"></div>

          <Link
            to={ROUTES.AUTH.LOGIN}
            className="text-xs xl:text-[13px] font-bold text-slate-700 hover:text-[#84C163] px-2.5 xl:px-3 py-1.5 rounded-full hover:bg-slate-100 transition-colors leading-none whitespace-nowrap"
          >
            Masuk
          </Link>

          <Link
            to={ROUTES.AUTH.REGISTER}
            className="bg-slate-900 hover:bg-[#84C163] text-white text-xs xl:text-[12.5px] font-bold px-3.5 xl:px-4.5 py-2 xl:py-2.5 rounded-full shadow-sm hover:shadow-md hover:shadow-[#84C163]/25 transition-all duration-300 active:scale-95 flex items-center gap-1.5 leading-none whitespace-nowrap"
          >
            <span>Coba Gratis</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Hamburger Toggle UI */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-2 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-xl focus:outline-none transition-colors active:scale-95"
            aria-label="Toggle Navigation"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 transition-transform duration-200 rotate-90" />
            ) : (
              <Menu className="w-5 h-5 transition-transform duration-200" />
            )}
          </button>
        </div>
      </div>

      <MobileNavMenu open={mobileMenuOpen} onNavigate={closeMenu} />
    </header>
  );
};


