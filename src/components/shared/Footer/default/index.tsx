import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { IloveTeraturLogo } from "../../../../assets";
import { ROUTES } from "../../../../router/routes";

const Footer: React.FC = () => {
  const [emailSub, setEmailSub] = useState("");
  const [newsletterSent, setNewsletterSent] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailSub.trim()) return;
    setNewsletterSent(true);
    toast.success("Terima kasih! Materi dan update Teratur.Id akan dikirim ke email Anda.");
    setEmailSub("");
    setTimeout(() => setNewsletterSent(false), 3000);
  };

  return (
    <footer
      id="contact"
      className="bg-slate-900 text-white pt-12 sm:pt-16 pb-8 mt-10 sm:mt-16 rounded-t-2xl sm:rounded-t-3xl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Newsletter Box */}
        <div
          className="bg-gradient-to-r from-slate-800 via-slate-800/95 to-slate-900 border border-slate-700 rounded-2xl sm:rounded-3xl p-6 sm:p-10 mb-10 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6"
          data-aos="fade-up"
        >
          <div className="text-center lg:text-left w-full lg:w-1/2">
            <span className="text-[10px] font-bold text-[#84C163] tracking-wider uppercase bg-[#84C163]/10 px-2 py-1 rounded">
              NEWSLETTER &amp; UPDATE
            </span>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-white mt-2 mb-2">
              Siap Buat Bisnis Lebih Teratur?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-medium">
              Dapatkan panduan optimasi HPP &amp; informasi update fitur
              Teratur.Id langsung ke email Anda.
            </p>
          </div>

          <form
            onSubmit={handleNewsletterSubmit}
            className="w-full lg:w-1/2 flex flex-col sm:flex-row gap-3"
          >
            <input
              type="email"
              value={emailSub}
              onChange={(e) => setEmailSub(e.target.value)}
              placeholder="Masukkan email bisnis Anda"
              required
              className="flex-grow px-5 py-3.5 rounded-full text-slate-800 text-xs sm:text-sm focus:outline-none bg-white shadow-inner"
            />
            <button
              type="submit"
              className="bg-[#84C163] hover:bg-[#72ad52] text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-full transition-colors whitespace-nowrap shadow-md active:scale-95"
            >
              {newsletterSent ? "Terkirim!" : "Subscribe"}
            </button>
          </form>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-slate-800 text-xs">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white p-1 border border-slate-700/50 shadow-sm flex items-center justify-center">
                <img
                  src={IloveTeraturLogo}
                  alt="Teratur Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white">
                Teratur.<span className="text-[#84C163]">ID</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed max-w-sm">
              Sistem POS, Smart Inventory, Auto Stock Deduction, dan Laporan
              Keuangan Terintegrasi khusus untuk pertumbuhan bisnis.
            </p>
          </div>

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

          {/* Kontak */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-3">
            <h4 className="font-bold text-white tracking-wider uppercase">
              Hubungi Kami
            </h4>
            <ul className="space-y-3 text-slate-400 font-medium">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#84C163] shrink-0 mt-0.5" />
                <span>
                  Jl. Trans Sulawesi No. 88, Kota Palu,
                  <br />
                  Sulawesi Tengah 94111
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#84C163]" />
                <a
                  href="mailto:info@teratur.id"
                  className="hover:text-[#84C163] transition-colors"
                >
                  info@teratur.id
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#84C163]" />
                <a
                  href="https://wa.me/6282199887766"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#84C163] transition-colors"
                >
                  +62 821-9988-7766
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#84C163]" />
                <span>Senin - Minggu, 08:00 - 22:00 WITA</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-3 text-center md:text-left">
          <p>
            © {new Date().getFullYear()} Teratur.Id Platform. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to={ROUTES.BANTUAN}
              className="hover:text-slate-300 transition-colors"
            >
              Pusat Bantuan
            </Link>
            <Link
              to={ROUTES.KONTAK}
              className="hover:text-slate-300 transition-colors"
            >
              Kontak Tim
            </Link>
            <Link
              to={ROUTES.PRIVACY}
              className="hover:text-slate-300 transition-colors"
            >
              Kebijakan Privasi
            </Link>
            <Link
              to={ROUTES.TERMS}
              className="hover:text-slate-300 transition-colors"
            >
              Syarat &amp; Ketentuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
