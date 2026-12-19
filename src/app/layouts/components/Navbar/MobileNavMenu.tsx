import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, ChevronRight } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import { NAV_GROUPS } from "./navLinks";

interface MobileNavMenuProps {
  open: boolean;
  onNavigate: () => void;
}

export const MobileNavMenu: React.FC<MobileNavMenuProps> = ({
  open,
  onNavigate,
}) => {
  const [expanded, setExpanded] = useState<string | null>(NAV_GROUPS[0].label);

  return (
    <div
      id="mobile-navigation"
      aria-hidden={!open}
      inert={!open}
      className={`fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain bg-white px-5 pb-8 pt-[84px] text-[#030303] transition-[opacity,visibility] duration-300 lg:hidden ${
        open ? "visible opacity-100" : "invisible opacity-0 pointer-events-none"
      }`}
    >
      <nav className="flex flex-col divide-y divide-black/10 border-y border-black/10">
        {NAV_GROUPS.map((group) => {
          const isExpanded = expanded === group.label;
          return (
            <div key={group.label}>
              <button
                type="button"
                aria-expanded={isExpanded}
                onClick={() => setExpanded(isExpanded ? null : group.label)}
                className="flex w-full items-center justify-between py-4 text-left public-h4"
              >
                {group.label}
                <ChevronDown
                  className={`h-5 w-5 text-[#737373] transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                />
              </button>
              <div
                className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="grid gap-1 pb-4">
                    {group.items.map((item) => (
                      <Link
                        key={item.label}
                        to={item.to}
                        onClick={onNavigate}
                        className="flex items-center justify-between rounded-xl bg-[#f7f6f5] px-4 py-3.5 text-[0.92rem] font-medium transition-colors hover:bg-[#eef3ff]"
                      >
                        <span>{item.label}</span>
                        <span className="flex items-center gap-2">
                          {item.live && (
                            <span className="h-2 w-2 rounded-full bg-[#84c163]" />
                          )}
                          <ChevronRight className="h-4 w-4 text-[#737373]" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        <Link
          to="/#pricing"
          onClick={onNavigate}
          className="flex items-center justify-between py-4 public-h4"
        >
          Harga
          <ChevronRight className="h-5 w-5 text-[#737373]" />
        </Link>
      </nav>

      <div className="mt-6 flex flex-col gap-2.5">
        <Link
          to={ROUTES.AUTH.LOGIN}
          onClick={onNavigate}
          className="btn-site btn-site-outline-dark w-full"
        >
          Masuk
        </Link>
        <Link
          to={ROUTES.AUTH.REGISTER}
          onClick={onNavigate}
          className="btn-site btn-site-primary w-full"
        >
          Coba Gratis
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-auto pt-8 text-center text-[0.72rem] text-[#737373]">
        Teratur.Id — Cashier, Inventory &amp; Financial System
      </div>
    </div>
  );
};
