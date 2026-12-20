import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";
import { PwaInstallButton } from "@/shared/pwa";
import { MobileNavSubmenu } from "./MobileNavSubmenu";
import { NAV_GROUPS } from "./navLinks";

interface MobileNavMenuProps {
  open: boolean;
  onNavigate: () => void;
  onClose: () => void;
}

export const MobileNavMenu: React.FC<MobileNavMenuProps> = ({
  open,
  onNavigate,
  onClose,
}) => {
  const [activeGroup, setActiveGroup] = useState<string | null>(null);
  const group = NAV_GROUPS.find((item) => item.label === activeGroup) ?? null;

  const handleNavigate = () => {
    setActiveGroup(null);
    onNavigate();
  };

  const openGroup = (label: string) => {
    setActiveGroup(label);
    requestAnimationFrame(() => {
      document.getElementById("mobile-menu-back")?.focus();
    });
  };

  const closeGroup = () => {
    const label = activeGroup;
    setActiveGroup(null);
    requestAnimationFrame(() => {
      if (!label) return;
      document
        .querySelector<HTMLElement>(
          `#mobile-navigation [data-mobile-group="${label}"]`,
        )
        ?.focus();
    });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Escape") return;
    event.stopPropagation();
    if (activeGroup) {
      closeGroup();
      return;
    }
    onClose();
  };

  return (
    <div
      id="mobile-navigation"
      role="dialog"
      aria-modal="true"
      aria-label="Menu navigasi"
      aria-hidden={!open}
      inert={!open}
      onKeyDown={handleKeyDown}
      onTransitionEnd={(event) => {
        if (!open && event.target === event.currentTarget) {
          setActiveGroup(null);
        }
      }}
      className={`fixed inset-0 z-[60] flex flex-col bg-white text-[#0A0A0A] transition-[opacity,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:duration-[1ms] lg:hidden ${
        open
          ? "visible opacity-100"
          : "invisible pointer-events-none opacity-0"
      }`}
    >
      <div className="flex min-h-0 flex-1 flex-col pt-[72px]">
        <div className="relative min-h-0 flex-1 overflow-hidden">
          <div
            aria-hidden={Boolean(activeGroup)}
            inert={Boolean(activeGroup)}
            className={`absolute inset-0 overflow-y-auto overscroll-contain px-6 pb-8 pt-5 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              activeGroup
                ? "pointer-events-none -translate-x-6 opacity-0"
                : "translate-x-0 opacity-100"
            }`}
          >
            <nav aria-label="Navigasi seluler">
              <ul className="flex flex-col">
                {NAV_GROUPS.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      data-mobile-group={item.label}
                      onClick={() => openGroup(item.label)}
                      className="flex w-full items-center justify-between rounded-md py-2.5 text-left font-display text-[1.45rem] font-normal leading-[1.3] tracking-[-0.025em] transition-opacity duration-200 hover:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] motion-reduce:transition-none"
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className="h-[7px] w-[7px] rotate-45 border-r border-t border-current"
                      />
                    </button>
                  </li>
                ))}
                <li>
                  <Link
                    to="/#pricing"
                    onClick={handleNavigate}
                    className="flex items-center justify-between rounded-md py-2.5 font-display text-[1.45rem] font-normal leading-[1.3] tracking-[-0.025em] transition-opacity duration-200 hover:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] motion-reduce:transition-none"
                  >
                    Harga
                  </Link>
                </li>
              </ul>
            </nav>
            <p className="mt-10 text-[12px] leading-[1.6] text-[#525252]">
              Teratur.Id — Kasir, Inventori &amp; Sistem Keuangan
            </p>
          </div>

          <div
            aria-hidden={!activeGroup}
            inert={!activeGroup}
            className={`absolute inset-0 overflow-y-auto overscroll-contain px-6 pb-8 pt-3 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              activeGroup
                ? "translate-x-0 opacity-100"
                : "pointer-events-none translate-x-8 opacity-0"
            }`}
          >
            {group && (
              <MobileNavSubmenu
                group={group}
                onBack={closeGroup}
                onNavigate={handleNavigate}
              />
            )}
          </div>
        </div>

        <div className="shrink-0 border-t border-[#0A0A0A]/10 bg-white px-6 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">
          <PwaInstallButton variant="mobile" className="mb-2" />
          <div className="grid grid-cols-2 gap-2">
            <Link
              to={ROUTES.AUTH.LOGIN}
              onClick={handleNavigate}
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#F6F6F6] text-[14px] font-medium text-[#0A0A0A] transition-colors duration-200 hover:bg-[#E2E2E2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] motion-reduce:transition-none"
            >
              Masuk
            </Link>
            <Link
              to={ROUTES.AUTH.REGISTER}
              onClick={handleNavigate}
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#0A0A0A] text-[14px] font-medium text-white transition-colors duration-200 hover:bg-[#262626] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] motion-reduce:transition-none"
            >
              Coba Gratis
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
