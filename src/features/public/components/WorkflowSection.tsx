import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Zap } from "lucide-react";

const steps = [
  {
    title: "Input Bahan & Resep HPP Menu",
    desc: "Daftarkan bahan baku (kopi, gula, susu, cup) lalu hubungkan ke resep produk untuk kalkulasi otomatis nilai modal & HPP.",
    active: false,
  },
  {
    title: "Transaksi Kasir & Auto Stock Deduct",
    desc: "Kasir memproses pesanan dengan pencatatan shift. Stok bahan terpotong presisi otomatis tanpa input manual lagi.",
    active: true,
  },
  {
    title: "Pantau Net Profit & JIT",
    desc: "Pantau omset, COGS, Laba Bersih real-time, serta rekomendasi belanja bahan Just In Time (JIT) sebelum stok habis.",
    active: false,
  },
];

export const WorkflowSection: React.FC = () => {
  return (
    <section id="inventory" className="public-section bg-[#f7f6f5]">
      <div className="public-container">
        <div
          className="mb-10 grid gap-6 sm:mb-14 lg:grid-cols-12 lg:items-end"
          data-reveal="fade-up"
        >
          <div className="lg:col-span-7">
            <span className="public-eyebrow text-[#006aff]">Cara Kerja</span>
            <h2 className="public-h2 mt-4 max-w-2xl">
              Journey Bisnis Teratur.Id Made Simple!
            </h2>
          </div>
          <p className="public-lead lg:col-span-5">
            Hanya butuh 3 langkah sederhana untuk mentransformasi operasional
            outlet Anda menjadi rapi dan terukur.
          </p>
        </div>

        <div className="grid items-stretch gap-4 md:grid-cols-3 lg:gap-5">
          {steps.map((step, index) => (
            <article
              key={step.title}
              data-reveal="fade-up"
              data-reveal-delay={String(index * 90)}
              className={`flex min-h-[19rem] flex-col rounded-[1.75rem] p-6 transition-[background-color,border-color,box-shadow,translate] duration-500 ease-out hover:-translate-y-1.5 sm:p-8 ${
                step.active
                  ? "bg-[#030303] text-white shadow-[0_28px_60px_rgba(0,0,0,0.18)]"
                  : "border border-black/10 bg-white text-[#030303] hover:shadow-[0_22px_48px_rgba(0,0,0,0.08)]"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <span
                  className={`public-display text-[4.2rem] leading-[0.8] ${
                    step.active ? "text-[#84c163]" : "text-black/15"
                  }`}
                >
                  0{index + 1}
                </span>
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full border ${
                    step.active
                      ? "border-white/15 bg-white/10 text-[#84c163]"
                      : "border-black/10 bg-[#f7f6f5] text-[#030303]"
                  }`}
                >
                  <Zap className="h-4 w-4" />
                </span>
              </div>

              <div className="mt-auto pt-10">
                <h3 className="public-h4 max-w-xs text-[1.35rem]">
                  {step.title}
                </h3>
                <p
                  className={`mt-3 text-[0.86rem] leading-relaxed ${
                    step.active ? "text-white/65" : "text-[#5f5f5f]"
                  }`}
                >
                  {step.desc}
                </p>

                {step.active && (
                  <Link
                    to="/#simulasi"
                    className="site-link site-link-light mt-6 text-[0.74rem] font-bold uppercase tracking-[0.1em]"
                  >
                    COBA SIMULASI KASIR LIVE
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
