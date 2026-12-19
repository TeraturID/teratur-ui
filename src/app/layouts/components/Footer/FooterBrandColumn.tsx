import React from "react";
import {
  IloveTeraturLogo,
  IloveTeraturLogoDimensions,
} from "@/shared/assets";

export const FooterBrandColumn: React.FC = () => (
  <div className="space-y-5 lg:col-span-4">
    <div className="flex items-center gap-2.5">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1.5">
        <img
          src={IloveTeraturLogo}
          alt="Teratur Logo"
          width={IloveTeraturLogoDimensions.width}
          height={IloveTeraturLogoDimensions.height}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain"
        />
      </div>
      <span className="text-[1.3rem] font-bold tracking-[-0.04em] text-white">
        Teratur.<span className="text-[#84c163]">ID</span>
      </span>
    </div>
    <p className="max-w-sm text-[0.84rem] leading-relaxed text-white/55">
      Sistem POS, Smart Inventory, Auto Stock Deduction, dan Laporan Keuangan
      Terintegrasi khusus untuk pertumbuhan bisnis.
    </p>
    <div className="inline-flex items-center gap-2 text-[0.72rem] font-medium text-white/45">
      <span className="h-1.5 w-1.5 rounded-full bg-[#84c163]" />
      Dibuat untuk F&amp;B Indonesia
    </div>
  </div>
);
