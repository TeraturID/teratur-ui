import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import { useIsScrolled } from "@/shared/hooks/useIsScrolled";
import { MobileNavMenu } from "./MobileNavMenu";
import { NavDropdown } from "./NavDropdown";
import { NavbarActions } from "./NavbarActions";
import { NavbarBrand } from "./NavbarBrand";
import { NAV_ENTRIES } from "./navLinks";

const CLOSE_DELAY = 140;

const NavbarContent: React.FC<{ pathname: string }> = ({ pathname }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const closeTimer = useRef<number | null>(null);
  const isScrolled = useIsScrolled();
  const isTransparent =
    pathname === ROUTES.LANDING && !isScrolled && !mobileMenuOpen;

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  useEffect(
    () => () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    },
    [],
  );

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openDropdown = (label: string) => {
    clearCloseTimer();
    setOpenMenu(label);
  };

  const closeDropdown = () => {
    clearCloseTimer();
    setOpenMenu(null);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimer.current = window.setTimeout(
      () => setOpenMenu(null),
      CLOSE_DELAY,
    );
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[70] transition-[background-color,border-color,box-shadow,color] duration-500 ${
        isTransparent
          ? "border-b border-transparent bg-transparent text-white"
          : "border-b border-black/10 bg-white/92 text-[#030303] shadow-[0_1px_20px_rgba(0,0,0,0.04)] backdrop-blur-xl"
      }`}
      onMouseLeave={scheduleClose}
    >
      <div
        className={`public-container flex items-center justify-between gap-4 transition-[height] duration-500 ${
          isScrolled ? "h-[64px]" : "h-[76px]"
        }`}
      >
        <NavbarBrand
          transparent={isTransparent}
          onNavigate={() => setMobileMenuOpen(false)}
        />

        <nav
          className="hidden items-center gap-0.5 lg:flex"
          aria-label="Navigasi utama"
        >
          {NAV_ENTRIES.map((entry) =>
            entry.kind === "link" ? (
              <Link
                key={entry.label}
                to={entry.to}
                onClick={closeDropdown}
                className="rounded-lg px-3 py-2 text-[0.82rem] font-medium tracking-[-0.005em] transition-colors duration-200 hover:text-[#006aff]"
              >
                {entry.label}
              </Link>
            ) : (
              <NavDropdown
                key={entry.group.label}
                group={entry.group}
                isOpen={openMenu === entry.group.label}
                onOpen={() => openDropdown(entry.group.label)}
                onClose={closeDropdown}
                onScheduleClose={scheduleClose}
              />
            ),
          )}
        </nav>

        <NavbarActions transparent={isTransparent} />

        <button
          type="button"
          onClick={() => setMobileMenuOpen((previous) => !previous)}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors duration-200 lg:hidden ${
            isTransparent
              ? "border-white/25 bg-white/10 text-white"
              : "border-black/10 bg-white text-[#030303]"
          }`}
          aria-label="Buka menu navigasi"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {createPortal(
        <MobileNavMenu
          open={mobileMenuOpen}
          onNavigate={() => setMobileMenuOpen(false)}
        />,
        document.body,
      )}
    </header>
  );
};

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  return <NavbarContent key={pathname} pathname={pathname} />;
};
