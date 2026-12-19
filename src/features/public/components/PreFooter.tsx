import React from "react";
import { Target, Lightbulb, Handshake } from "lucide-react";

const reasons = [
  {
    icon: Target,
    title: "Dibuat untuk F&B Indonesia",
    desc: "Kami lahir dari masalah nyata pelaku usaha F&B lokal yang kesulitan mengelola stok, merekap penjualan harian, dan memahami laba rugi bisnisnya.",
  },
  {
    icon: Lightbulb,
    title: "Teknologi yang Sederhana",
    desc: "Kami percaya teknologi terbaik adalah yang tidak terasa seperti teknologi—mudah, cepat, dan langsung memberikan nilai nyata sejak hari pertama.",
  },
  {
    icon: Handshake,
    title: "Tumbuh Bersama UMKM",
    desc: "Misi kami bukan sekadar menjual software, tapi menjadi mitra terpercaya yang ikut tumbuh bersama setiap UMKM Indonesia menuju bisnis yang lebih teratur.",
  },
];

export const PreFooter: React.FC = () => {
  return (
    <section
      id="tentang"
      className="bg-transparent text-textdark relative overflow-hidden"
    >
      {/* ── MISI / VISI SECTION ── */}
      <div className="max-w-7xl mx-auto px-2 sm:px-6 pt-10 sm:pt-14 lg:pt-16 pb-12 sm:pb-14">
        {/* Header - Left Aligned */}
        <div className="max-w-3xl mb-10 sm:mb-12 space-y-3" data-reveal>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight leading-tight text-textdark">
            Membangun Bisnis F&B yang{" "}
            <span className="text-[#84C163]">Teratur</span> &amp; Transparan
          </h2>
          <p className="text-textlight text-base sm:text-lg leading-relaxed">
            Teratur.ID lahir dari keresahan sederhana: mengapa usaha F&B yang
            produktif masih harus bergulat dengan catatan stok di buku manual
            dan laporan penjualan yang tidak akurat?
          </p>
        </div>

        {/* Reasons — left aligned */}
        <div className="max-w-3xl mb-16 sm:mb-20 space-y-8 sm:space-y-10">
          {reasons.map((r, i) => {
            const Icon = r.icon;
            return (
              <div
                key={i}
                data-reveal
                data-reveal-delay={String(i * 80)}
                className="flex items-start gap-5 group"
              >
                <div className="shrink-0 mt-0.5 w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#84C163]/10 border border-[#84C163]/20 flex items-center justify-center transition-[scale,background-color] duration-200 ease-out group-hover:scale-105 group-hover:bg-[#84C163]/15">
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#84C163]" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-textdark mb-1.5">
                    {r.title}
                  </h3>
                  <p className="text-textlight text-sm sm:text-base leading-relaxed">
                    {r.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

