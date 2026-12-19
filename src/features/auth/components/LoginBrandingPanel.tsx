import React from "react";
import { Layers, ShieldCheck, Store, TrendingUp } from "lucide-react";
import { IloveTeraturLogo } from "@/shared/assets";

// ─── Desktop: Left Branding Panel ──────────────────────────────────────────
export const LoginBrandingPanel: React.FC = () => (
  <div className="relative hidden lg:flex flex-col justify-between bg-slate-900 p-10 overflow-hidden">
    {/* Grid pattern */}
    <div className="pointer-events-none absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:40px_40px]" />
    <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-[#84C163]/15 blur-3xl pointer-events-none" />
    <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-[#84C163]/15 blur-3xl pointer-events-none" />

    {/* Logo */}
    <div className="relative flex items-center gap-2.5">
      <img
        src={IloveTeraturLogo}
        alt="Teratur logo"
        className="h-9 w-9 object-contain"
      />
      <span className="text-2xl font-extrabold text-white tracking-tight">
        Teratur.<span className="text-[#84C163]">ID</span>
      </span>
    </div>

    {/* Copy */}
    <div className="relative space-y-6">
      <h2 className="text-3xl font-bold text-white leading-tight tracking-tight">
        Selamat Datang
        <br />
        <span className="text-[#84C163]">Selamat Bekerja</span>
      </h2>
      <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
        Masuk ke dashboard TERATUR Anda untuk memantau performa penjualan, stok
        bahan baku, dan analisis bisnis real-time.
      </p>
      <div className="space-y-3">
        {[
          {
            icon: <Layers className="w-4 h-4" />,
            text: "Pantau Omset Real-time Lintas Cabang",
          },
          {
            icon: <Store className="w-4 h-4" />,
            text: "Analisis Re-Order Point (ROP) Bahan",
          },
          {
            icon: <TrendingUp className="w-4 h-4" />,
            text: "Rekomendasi Bisnis Bertenaga AI",
          },
        ].map((f, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-[#84C163]">
              {f.icon}
            </div>
            <span className="text-slate-400 text-sm">{f.text}</span>
          </div>
        ))}
      </div>
    </div>

    {/* Footer */}
    <div className="relative flex items-center gap-2 text-slate-500 text-xs">
      <ShieldCheck className="w-4 h-4 text-[#84C163]" />
      Data Anda dienkripsi dan tersimpan aman
    </div>
  </div>
);
