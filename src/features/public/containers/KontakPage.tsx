import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { PublicLayout } from "@/app/layouts/PublicLayout";
import { Seo } from "@/shared/ui/Seo";
import { ROUTES } from "@/shared/constants/routes";
import { ContactInfoPanel } from "@/features/public/components/ContactInfoPanel";
import { ContactForm } from "@/features/public/components/ContactForm";

export const KontakPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <PublicLayout>
      <Seo
        title="Kontak & Konsultasi Bisnis"
        description="Hubungi tim Teratur.Id untuk konsultasi POS, demo produk, dan pertanyaan seputar manajemen stok serta laporan keuangan bisnis Anda."
        path={ROUTES.KONTAK}
      />

      <section className="relative overflow-hidden bg-[#030303] text-white">
        <div className="site-dot-grid pointer-events-none absolute inset-0 opacity-15" />
        <div className="pointer-events-none absolute -right-24 top-0 h-[30rem] w-[30rem] rounded-full bg-[#006aff]/25 blur-[130px]" />

        <div className="public-container relative pb-[clamp(9rem,16vw,12rem)] pt-[7.5rem] sm:pt-[8.5rem]">
          <nav
            className="flex items-center gap-2 text-[0.72rem] font-medium text-white/45"
            aria-label="Breadcrumb"
          >
            <Link
              to={ROUTES.LANDING}
              className="transition-colors hover:text-white"
            >
              Beranda
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-white/25" />
            <span className="text-white/85">Kontak &amp; Konsultasi</span>
          </nav>

          <div
            className="mt-8 max-w-3xl"
            data-reveal="fade-up"
          >
            <span className="motion-hero motion-hero-1 inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 public-eyebrow text-[#84c163]">
              Layanan Pelanggan TERATUR
            </span>
            <h1 className="motion-hero motion-hero-2 public-h1-page mt-5 text-white">
              Ada Pertanyaan?{" "}
              <span className="block text-[#84c163]">
                Tim Kami Siap Membantu
              </span>
            </h1>
            <p className="motion-hero motion-hero-3 mt-5 max-w-xl text-[0.94rem] leading-relaxed text-white/65 sm:text-[1rem]">
              Tim support &amp; konsultan bisnis kami siap merespons pertanyaan
              Anda dalam hitungan menit.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white pb-[clamp(4rem,7vw,7rem)]">
        <div className="public-container relative -mt-[clamp(5.5rem,11vw,8.5rem)]">
          <div
            className="grid grid-cols-1 gap-3 rounded-[2rem] border border-black/10 bg-[#f7f6f5] p-3 shadow-[0_30px_80px_rgba(3,3,3,0.12)] lg:grid-cols-12 lg:p-4"
            data-reveal="fade-up"
          >
            <ContactInfoPanel />
            <ContactForm />
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
