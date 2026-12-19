import React from "react";
import { IloveTeraturLogo } from "@/shared/assets";

export const FooterBrandColumn: React.FC = () => (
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

);
