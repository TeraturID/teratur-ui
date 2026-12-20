import React, { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { MobileNavMenu } from "./MobileNavMenu";
import { MegaMenu } from "./MegaMenu";
import { NavDropdown } from "./NavDropdown";
import { NavbarActions } from "./NavbarActions";
import { NavbarBrand } from "./NavbarBrand";
import { NAV_ENTRIES } from "./navLinks";
import { useNavbarState } from "./useNavbarState";

const NavbarContent: React.FC<{ pathname: string }> = ({ pathname }) => {
  const headerRef = useRef<HTMLElement>(null);
  const [mobileMenuMounted, setMobileMenuMounted] = useState(false);
  const nav = useNavbarState(pathname, headerRef);

  const handleMobileToggle = () => {
    if (!nav.mobileMenuOpen) setMobileMenuMounted(true);
    nav.toggleMobileMenu();
  };

  return (
    <header
      ref={headerRef}
      onBlurCapture={nav.handleHeaderBlur}
      className={`fixed inset-x-0 top-0 z-[70] border-b transition-[background-color,border-color,box-shadow,color,height] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none ${
        nav.isTransparent
          ? "border-transparent bg-transparent text-white"
          : "border-[#0A0A0A]/10 bg-white/95 text-[#0A0A0A] shadow-[0_1px_0_rgba(10, 10, 10,0.04)] backdrop-blur-md"
      }`}
    >
      <div
        className={`flex w-full items-center gap-4 px-5 transition-[height] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none sm:px-6 lg:px-8 ${
          nav.isScrolled ? "h-[64px]" : "h-[64px] lg:h-[72px]"
        }`}
      >
        <NavbarBrand
          transparent={nav.isTransparent}
          onNavigate={nav.closeAllMenus}
        />

        <nav
          aria-label="Navigasi utama"
          onMouseLeave={nav.scheduleClose}
          className="ml-5 hidden items-center gap-0.5 lg:flex"
        >
          {NAV_ENTRIES.map((entry) =>
            entry.kind === "link" ? (
              <Link
                key={entry.label}
                to={entry.to}
                onClick={nav.closeDropdown}
                onMouseEnter={nav.closeDropdown}
                className={`inline-flex h-10 items-center rounded-full px-3 text-[15px] leading-[1.4] tracking-[-0.005em] transition-[opacity,color] duration-200 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current motion-reduce:transition-none ${
                  nav.openMenu ? "opacity-45" : "opacity-100 hover:opacity-60"
                }`}
              >
                {entry.label}
              </Link>
            ) : (
              <NavDropdown
                key={entry.group.label}
                group={entry.group}
                isOpen={nav.openMenu === entry.group.label}
                dimmed={Boolean(nav.openMenu) && nav.openMenu !== entry.group.label}
                onOpen={(focusFirst) => nav.openDropdown(entry.group, focusFirst)}
                onClose={nav.closeDropdown}
                triggerRef={(node) =>
                  nav.registerTrigger(entry.group.label, node)
                }
              />
            ),
          )}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <NavbarActions
            transparent={nav.isTransparent}
            onNavigate={nav.closeAllMenus}
          />
          <button
            type="button"
            onClick={handleMobileToggle}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-opacity duration-200 hover:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current motion-reduce:transition-none lg:hidden"
            aria-label={
              nav.mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
            }
            aria-expanded={nav.mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            <span aria-hidden="true" className="relative block h-4 w-5">
              <span
                className={`absolute left-0 top-[5px] h-[1.5px] w-5 bg-current transition-transform duration-200 motion-reduce:transition-none ${
                  nav.mobileMenuOpen ? "translate-y-[3px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-[5px] left-0 h-[1.5px] w-5 bg-current transition-transform duration-200 motion-reduce:transition-none ${
                  nav.mobileMenuOpen ? "-translate-y-[3px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <MegaMenu
        group={nav.megaGroup}
        isOpen={Boolean(nav.openMenu)}
        onNavigate={nav.closeDropdown}
        onMouseEnter={nav.clearCloseTimer}
        onMouseLeave={nav.scheduleClose}
      />

      {mobileMenuMounted &&
        createPortal(
          <MobileNavMenu
            open={nav.mobileMenuOpen}
            onNavigate={nav.closeMobileMenu}
            onClose={nav.closeMobileMenu}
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
