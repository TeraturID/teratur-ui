import React from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";

export const FooterNavColumns: React.FC = () => (
  <>
          {/* Modul Utama */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-bold text-white tracking-wider uppercase">
              Modul Utama
            </h4>
            <ul className="space-y-2 text-slate-400 font-medium">
              <li>
                <a
                  href="/#master"
                  className="hover:text-[#84C163] transition-colors"
                >
                  Master Bahan Baku
                </a>
              </li>
              <li>
                <a
                  href="/#master"
                  className="hover:text-[#84C163] transition-colors"
                >
                  Master Resep HPP
                </a>
              </li>
              <li>
                <a
                  href="/#inventory"
                  className="hover:text-[#84C163] transition-colors"
                >
                  Auto Stock Deduction
                </a>
              </li>
              <li>
                <a
                  href="/#inventory"
                  className="hover:text-[#84C163] transition-colors"
                >
                  Just In Time (JIT)
                </a>
              </li>
              <li>
                <Link
                  to="/#pricing"
                  className="hover:text-[#84C163] transition-colors"
                >
                  Harga &amp; Paket
                </Link>
              </li>
              <li>
                <Link
                  to="/#faq"
                  className="hover:text-[#84C163] transition-colors"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Ekosistem */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-bold text-white tracking-wider uppercase">
              Ekosistem
            </h4>
            <ul className="space-y-2 text-slate-400 font-medium">
              <li>
                <Link
                  to={ROUTES.POS}
                  className="hover:text-[#84C163] transition-colors"
                >
                  Point of Sale (POS)
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.INVENTARIS}
                  className="hover:text-[#84C163] transition-colors"
                >
                  Smart Inventory
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.TUTORIAL}
                  className="hover:text-[#84C163] transition-colors"
                >
                  Video Tutorial
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.HARDWARE}
                  className="hover:text-[#84C163] transition-colors"
                >
                  Hardware POS
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.BLOG}
                  className="hover:text-[#84C163] transition-colors"
                >
                  Blog &amp; Edukasi
                </Link>
              </li>
              <li>
                <Link
                  to="/#tentang"
                  className="hover:text-[#84C163] transition-colors"
                >
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.KONTAK}
                  className="hover:text-[#84C163] transition-colors"
                >
                  Hubungi Kami
                </Link>
              </li>
            </ul>
          </div>
  </>
);
