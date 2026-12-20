import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { floatingMenuItems, navItems } from "@/app/layouts/components/MobileSidebar/navItems";
import { menuKeyToRouteMap, routeToMenuKeyMap } from "@/app/layouts/components/Sidebar/sidebarMaps";
import { ROUTES } from "@/shared/constants/routes";

export const MobileSidebar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  const activeTabKey = routeToMenuKeyMap[location.pathname] || "dashboard-statistik";

  const handleMenuClick = (key: string) => {
    setIsMenuOpen(false);
    const targetRoute = menuKeyToRouteMap[key];
    if (targetRoute) {
      navigate(targetRoute);
    } else {
      navigate(ROUTES.DASHBOARD.HOME);
    }
  };

  return (
    <>
      {/* Dynamic Spacer: Menjaga agar konten paling bawah tidak tertutup Bottom Bar & mendukung iPhone Safe Area */}
      <div className="h-24 pb-[env(safe-area-inset-bottom)]" />

      {/* 1. BACKDROP OVERLAY DENGAN GLASSMORPHISM */}
      <div
        className={`
          fixed inset-0 bg-[#0A0A0A]/40 backdrop-blur-md z-[990] 
          transition-opacity duration-300 ease-out
          ${isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"}
        `}
        style={{ WebkitTapHighlightColor: "transparent" }}
        onClick={() => setIsMenuOpen(false)}
      />

      {/* 2. FLOATING QUICK ACTION CARD (POPUP MENU) */}
      <div
        className={`
          fixed bottom-[calc(76px+env(safe-area-inset-bottom))] left-3 right-3 max-w-sm mx-auto z-[995]
          bg-white/95 backdrop-blur-xl rounded-3xl shadow-[0_20px_50px_rgba(0, 102, 255,0.25)] 
          border border-[#E2E2E2] p-3
          transition-all duration-300 origin-bottom ease-[cubic-bezier(0.34,1.56,0.64,1)]
          ${isMenuOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-90 translate-y-6 pointer-events-none"}
        `}
      >
        <div className="px-2 py-1 mb-2 flex items-center justify-between border-b border-[#E2E2E2]">
          <span className="text-[10px] xs:text-[11px] font-bold text-[#525252] uppercase tracking-wider">
            Menu Akses Cepat
          </span>
          <span className="text-[9px] xs:text-[10px] font-semibold text-[#1D7F0E] bg-[#ECFAE9] px-2 py-0.5 rounded-full">
            TERATUR ID
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 relative z-10">
          {floatingMenuItems.map((item) => (
            <div
              key={item.key}
              onClick={() => handleMenuClick(item.key)}
              className="flex items-center gap-2 p-2 xs:p-2.5 rounded-2xl bg-[#F6F6F6]/80 hover:bg-[#0066FF]/10 active:scale-95 cursor-pointer transition-all duration-200 border border-[#E2E2E2]/80 group"
              style={{ WebkitTapHighlightColor: "transparent" }}
            >
              <div className="w-7 h-7 xs:w-8 xs:h-8 rounded-xl bg-gradient-to-br from-[#0066FF] to-[#0052CC] text-white flex items-center justify-center text-xs xs:text-sm shadow-sm group-hover:scale-110 transition-transform shrink-0">
                {item.icon}
              </div>
              <span className="font-bold text-[11px] xs:text-xs text-[#525252] group-hover:text-[#0066FF] transition-colors truncate">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. RESPONSIVE FLOATING DOCK BOTTOM NAVIGATION */}
      {/* Menggunakan inset safe area untuk mendukung notch iPhone X+, Samsung, Xiaomi, dll */}
      <div className="fixed bottom-[calc(8px+env(safe-area-inset-bottom))] left-2 right-2 xs:left-4 xs:right-4 z-[1000] max-w-md mx-auto pointer-events-none">
        <div
          className={`
            pointer-events-auto bg-white/90 backdrop-blur-xl border border-[#E2E2E2]/80
            shadow-[0_10px_35px_rgba(10, 10, 10,0.14)] rounded-3xl p-1 xs:p-1.5
            flex justify-between items-center transition-all duration-300 w-full
          `}
          style={{
            WebkitTapHighlightColor: "transparent",
          }}
        >
          {navItems.map((item) => {
            const isActive = activeTabKey === item.key;

            if (item.isCenterAction) {
              return (
                <div
                  key={item.key}
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="flex-1 flex flex-col items-center justify-center cursor-pointer group py-0.5"
                  style={{ WebkitTapHighlightColor: "transparent" }}
                >
                  <div
                    className={`
                      w-10 h-10 xs:w-11 xs:h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center text-white 
                      bg-gradient-to-br from-[#1D7F0E] to-[#0066FF]
                      shadow-[0_6px_16px_rgba(0, 102, 255,0.35)] 
                      transition-all duration-300 ease-out active:scale-90
                      ${isMenuOpen ? "rotate-45 scale-105" : "hover:scale-105"}
                    `}
                  >
                    {item.icon}
                  </div>
                </div>
              );
            }

            return (
              <div
                key={item.key}
                onClick={() => handleMenuClick(item.key)}
                className={`
                  flex-1 flex flex-col items-center justify-center py-1 rounded-2xl cursor-pointer 
                  transition-all duration-300 relative group active:scale-95 min-w-0
                  ${isActive ? "bg-[#0066FF]/10 text-[#0066FF]" : "text-[#525252] hover:text-[#525252]"}
                `}
                style={{ WebkitTapHighlightColor: "transparent" }}
              >
                <div className="text-base xs:text-lg transition-transform duration-200 group-hover:scale-110 flex items-center justify-center">
                  {item.icon}
                </div>
                <span
                  className={`
                    text-[9px] xs:text-[10px] mt-0.5 transition-all duration-200 truncate max-w-full px-0.5
                    ${isActive ? "font-bold text-[#0066FF]" : "font-medium text-[#525252]"}
                  `}
                >
                  {item.label}
                </span>

                {/* Indikator Titik Aktif Glowing */}
                {isActive && (
                  <span className="absolute -bottom-0.5 w-1.5 h-1.5 rounded-full bg-[#48C92B] shadow-[0_0_8px_#48C92B]" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};


