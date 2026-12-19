import React, { useState } from "react";
import { toast } from "sonner";

export const FooterNewsletter: React.FC = () => {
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
        <div
          className="bg-gradient-to-r from-slate-800 via-slate-800/95 to-slate-900 border border-slate-700 rounded-2xl sm:rounded-3xl p-6 sm:p-10 mb-10 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6"
          data-reveal="fade-up"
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
  );
};
