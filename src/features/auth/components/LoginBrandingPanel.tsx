import React, { useState, useEffect } from "react";
import { IloveTeraturBgAuth, IloveTeraturBgAuthSrcSet } from "@/shared/assets";
import { LazyImage } from "@/shared/ui/LazyImage";

const HIGHLIGHTS = [
  "Catat transaksi lebih cepat",
  "Pantau stok real-time",
  "Hitung HPP otomatis",
  "Laporan keuangan siap",
  "Kelola banyak outlet",
];

export const LoginBrandingPanel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HIGHLIGHTS.length);
    }, 2500); // Ganti angka ini (dalam ms) untuk mengatur kecepatan

    return () => clearInterval(interval);
  }, []);

  return (
    <aside className="flex min-h-dvh flex-col justify-center border-l border-[#0A0A0A]/10 bg-white px-10 py-10 xl:px-16 xl:py-12">
      <div className="mx-auto w-full max-w-[596px]">
        <div className="relative h-[min(58vh,596px)] w-full overflow-hidden rounded-xl bg-[#0a0a0a]">
          <LazyImage
            src={IloveTeraturBgAuth}
            srcSet={IloveTeraturBgAuthSrcSet}
            sizes="(min-width: 1280px) 596px, 46vw"
            width={960}
            height={540}
            alt=""
            loading="lazy"
            placeholderClassName="bg-[#1A1A1A]"
            fallbackClassName="bg-[#1A1A1A]"
            className="absolute inset-0 h-full w-full object-cover opacity-25 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#0A0A0A]/85 to-[#0A0A0A]/55" />
          <div className="relative flex h-full items-center px-8 xl:px-10">
            <ul className="space-y-1 font-display text-[1.55rem] leading-[1.25] tracking-[-0.03em]">
              {HIGHLIGHTS.map((line, index) => (
                <li
                  key={line}
                  className={`transition-colors duration-500 ease-in-out ${
                    index === activeIndex ? "text-white" : "text-white/25"
                  }`}
                >
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="font-display text-[1.9rem] font-normal leading-[1.1] tracking-[-0.035em] text-[#0A0A0A]">
            Lihat yang bisa dilakukan dengan Teratur.Id
          </h2>
          <p className="mt-3 max-w-lg text-[15px] leading-[1.55] text-[#525252]">
            Kasir, stok bahan, HPP, dan laporan keuangan dalam satu sistem yang
            dirancang untuk bisnis kuliner dan ritel Indonesia.
          </p>
          <p className="mt-5 text-[12px] leading-[1.5] text-[#525252]">
            Data bisnis Anda dienkripsi dan tersimpan aman.
          </p>
        </div>
      </div>
    </aside>
  );
};
