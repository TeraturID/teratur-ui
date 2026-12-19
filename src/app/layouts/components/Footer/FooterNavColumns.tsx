import React from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";

const linkClass =
  "inline-block text-[0.82rem] text-white/65 transition-[color,transform] duration-200 hover:translate-x-0.5 hover:text-white";

export const FooterNavColumns: React.FC = () => (
  <>
    <div className="space-y-4 lg:col-span-2">
      <h4 className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-white/40">
        Modul Utama
      </h4>
      <ul className="space-y-2.5">
        <li>
          <Link to="/#master" className={linkClass}>
            Master Bahan Baku
          </Link>
        </li>
        <li>
          <Link to="/#master" className={linkClass}>
            Master Resep HPP
          </Link>
        </li>
        <li>
          <Link to="/#inventory" className={linkClass}>
            Auto Stock Deduction
          </Link>
        </li>
        <li>
          <Link to="/#inventory" className={linkClass}>
            Just In Time (JIT)
          </Link>
        </li>
        <li>
          <Link to="/#pricing" className={linkClass}>
            Harga &amp; Paket
          </Link>
        </li>
        <li>
          <Link to="/#faq" className={linkClass}>
            FAQ
          </Link>
        </li>
      </ul>
    </div>

    <div className="space-y-4 lg:col-span-2">
      <h4 className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-white/40">
        Ekosistem
      </h4>
      <ul className="space-y-2.5">
        <li>
          <Link to={ROUTES.POS} className={linkClass}>
            Point of Sale (POS)
          </Link>
        </li>
        <li>
          <Link to={ROUTES.INVENTARIS} className={linkClass}>
            Smart Inventory
          </Link>
        </li>
        <li>
          <Link to={ROUTES.TUTORIAL} className={linkClass}>
            Video Tutorial
          </Link>
        </li>
        <li>
          <Link to={ROUTES.HARDWARE} className={linkClass}>
            Hardware POS
          </Link>
        </li>
        <li>
          <Link to={ROUTES.BLOG} className={linkClass}>
            Blog &amp; Edukasi
          </Link>
        </li>
        <li>
          <Link to="/#tentang" className={linkClass}>
            Tentang Kami
          </Link>
        </li>
        <li>
          <Link to={ROUTES.KONTAK} className={linkClass}>
            Hubungi Kami
          </Link>
        </li>
      </ul>
    </div>
  </>
);
