import React, { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";

export const FooterNewsletter: React.FC = () => {
  const [emailSub, setEmailSub] = useState("");
  const [newsletterSent, setNewsletterSent] = useState(false);
  const resetTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
    },
    [],
  );

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailSub.trim()) return;
    setNewsletterSent(true);
    toast.success(
      "Terima kasih! Materi dan update Teratur.Id akan dikirim ke email Anda.",
    );
    setEmailSub("");
    if (resetTimer.current) window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setNewsletterSent(false), 3000);
  };

  return (
    <div
      className="grid items-end gap-8 border-b border-white/12 pb-14 lg:grid-cols-12"
      data-reveal="fade-up"
    >
      <div className="lg:col-span-6">
        <span className="public-eyebrow text-[#84c163]">
          NEWSLETTER &amp; UPDATE
        </span>
        <h3 className="public-h3 mt-4 max-w-xl text-white">
          Siap Buat Bisnis Lebih Teratur?
        </h3>
        <p className="mt-4 max-w-md text-[0.86rem] leading-relaxed text-white/55">
          Dapatkan panduan optimasi HPP &amp; informasi update fitur Teratur.Id
          langsung ke email Anda.
        </p>
      </div>

      <form
        onSubmit={handleNewsletterSubmit}
        className="flex flex-col gap-2.5 sm:flex-row lg:col-span-6 lg:justify-end"
      >
        <label className="sr-only" htmlFor="footer-newsletter-email">
          Email bisnis Anda
        </label>
        <input
          id="footer-newsletter-email"
          type="email"
          value={emailSub}
          onChange={(e) => setEmailSub(e.target.value)}
          placeholder="Masukkan email bisnis Anda"
          required
          className="min-h-[3.4rem] w-full rounded-lg border border-white/15 bg-white/[0.06] px-4 text-[0.86rem] text-white placeholder:text-white/35 transition-colors focus:border-[#84c163] focus:outline-none sm:max-w-sm"
        />
        <button
          type="submit"
          className="btn-site btn-site-green shrink-0"
        >
          {newsletterSent ? "Terkirim!" : "Subscribe"}
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
};
