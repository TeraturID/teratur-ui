import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const ZenNavbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const navLinks = [
    { label: "Fitur", href: "#features" },
    { label: "Harga", href: "#pricing" },
    { label: "Demo", href: "#demo" },
    { label: "Blog", href: "/blog" },
  ];

  return (
    <>
      <style>{`
        .zen-navbar {
          transition: background 0.3s ease, box-shadow 0.3s ease, backdrop-filter 0.3s ease;
        }
        .zen-navbar.scrolled {
          background: rgba(248, 250, 252, 0.85);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow: 0 1px 0 rgba(0,0,0,0.06);
        }
        .zen-navbar:not(.scrolled) {
          background: transparent;
        }

        .zen-nav-link {
          position: relative;
          transition: color 0.2s ease;
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--color-textlight);
        }
        .zen-nav-link:hover {
          color: var(--color-textdark);
        }

        .zen-download-btn {
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .zen-download-btn:hover {
          transform: scale(1.02);
        }
        .zen-download-btn:active {
          transform: scale(0.98);
        }

        .zen-mobile-menu {
          position: fixed;
          inset-y: 0;
          right: 0;
          width: 260px;
          z-index: 50;
          background: white;
          box-shadow: -4px 0 24px rgba(0,0,0,0.08);
          transform: translateX(100%);
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .zen-mobile-menu.open {
          transform: translateX(0);
        }

        .zen-overlay {
          position: fixed;
          inset: 0;
          z-index: 40;
          background: rgba(0,0,0,0.3);
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.3s ease;
        }
        .zen-overlay.open {
          opacity: 1;
          pointer-events: auto;
        }
      `}</style>

      <nav
        className={`zen-navbar relative z-20 w-full ${scrolled ? "scrolled" : ""}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-[auto_1fr_auto] items-center gap-2 py-4 lg:py-5">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-bold text-base text-textdark">
            <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center">
              <span className="text-white text-sm font-black">T</span>
            </div>
            <span>TERATUR</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-6 place-self-center">
            {navLinks.map((link) =>
              link.href.startsWith("#") ? (
                <a key={link.label} href={link.href} className="zen-nav-link">
                  {link.label}
                </a>
              ) : (
                <Link key={link.label} to={link.href} className="zen-nav-link">
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3 place-self-end">
            <Link
              to="/auth/login"
              className="hidden lg:block text-sm font-medium text-textlight hover:text-textdark transition-colors"
            >
              Masuk
            </Link>
            <Link
              to="/auth/register"
              className="zen-download-btn hidden lg:flex items-center gap-2 rounded-xl px-5 py-3 bg-textdark text-white text-sm font-semibold shadow-md"
            >
              Mulai Gratis
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden p-2 text-textdark cursor-pointer"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 12h16" />
                <path d="M4 18h16" />
                <path d="M4 6h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`zen-overlay ${mobileOpen ? "open" : ""}`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile menu */}
      <div className={`zen-mobile-menu ${mobileOpen ? "open" : ""}`}>
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
          <span className="font-bold text-textdark">Menu</span>
          <button
            onClick={() => setMobileOpen(false)}
            className="p-1 text-textlight hover:text-textdark"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <nav className="px-4 py-4 space-y-1">
          {navLinks.map((link) =>
            link.href.startsWith("#") ? (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-textdark hover:bg-gray-100 transition-colors"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                to={link.href}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-textdark hover:bg-gray-100 transition-colors"
              >
                {link.label}
              </Link>
            )
          )}
          <div className="pt-4 space-y-2">
            <Link
              to="/auth/login"
              className="block text-center px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-textdark hover:bg-gray-50 transition-colors"
            >
              Masuk
            </Link>
            <Link
              to="/auth/register"
              className="block text-center px-4 py-2.5 rounded-xl bg-textdark text-white text-sm font-semibold"
            >
              Mulai Gratis
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
};

export default ZenNavbar;
