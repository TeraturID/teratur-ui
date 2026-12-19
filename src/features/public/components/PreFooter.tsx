import React from "react";
import { Handshake, Lightbulb, Target } from "lucide-react";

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
    <section id="tentang" className="public-section bg-white">
      <div className="public-container grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5" data-reveal="fade-up">
          <span className="public-eyebrow text-[#006aff]">
            Tentang Teratur.Id
          </span>
          <h2 className="public-h2 mt-4 max-w-xl">
            Membangun Bisnis F&amp;B yang{" "}
            <span className="text-[#5f9c42]">Teratur</span> &amp; Transparan
          </h2>
          <p className="public-lead mt-5 max-w-md">
            Teratur.ID lahir dari keresahan sederhana: mengapa usaha F&amp;B
            yang produktif masih harus bergulat dengan catatan stok di buku
            manual dan laporan penjualan yang tidak akurat?
          </p>
        </div>

        <div className="lg:col-span-7 lg:pl-8">
          <div className="border-t border-black/10">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <div
                  key={reason.title}
                  data-reveal="fade-up"
                  data-reveal-delay={String(index * 90)}
                  className="group grid gap-5 border-b border-black/10 py-8 sm:grid-cols-[5rem_1fr] sm:gap-7 lg:py-10"
                >
                  <div className="flex items-center gap-4 sm:flex-col sm:items-start">
                    <div className="site-icon-tile transition-transform duration-500 ease-out group-hover:-rotate-3 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[0.66rem] text-black/35 sm:mt-3">
                      0{index + 1}
                    </span>
                  </div>
                  <div>
                    <h3 className="public-h4">{reason.title}</h3>
                    <p className="mt-2.5 max-w-xl text-[0.87rem] leading-relaxed text-[#5f5f5f]">
                      {reason.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
