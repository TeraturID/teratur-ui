import React from "react";
import { Plus, RotateCcw } from "lucide-react";
import {
  SIMULATION_MENUS,
  type SimulationMenu,
} from "@/features/public/data/posSimulation";

interface PosSimulationMenuProps {
  onSimulate: (menu: SimulationMenu) => void;
  onReset: () => void;
}

export const PosSimulationMenu: React.FC<PosSimulationMenuProps> = ({
  onSimulate,
  onReset,
}) => {
  return (
    <div className="min-w-0 space-y-4 lg:col-span-5">
      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white/50">
        Pilih Pesanan Masuk (Simulasi):
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {SIMULATION_MENUS.map((menu) => (
          <button
            key={menu.label}
            type="button"
            onClick={() => onSimulate(menu)}
            className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-left transition-[background-color,border-color,transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-[#48C92B]/60 hover:bg-white/[0.08] hover:shadow-[0_16px_36px_rgba(10, 10, 10,0.25)] active:translate-y-0 active:scale-[0.99] ${
              menu.wide ? "sm:col-span-2" : ""
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <span className="text-[0.84rem] font-semibold leading-snug text-white transition-colors group-hover:text-[#48C92B]">
                {menu.label}
              </span>
              <span className="shrink-0 rounded-full bg-[#48C92B]/15 px-2.5 py-1 font-mono text-[0.64rem] font-bold text-[#48C92B]">
                {menu.priceLabel}
              </span>
            </div>
            <div className="mt-3 flex items-end justify-between gap-3">
              <p className="text-[0.68rem] leading-relaxed text-white/45">
                {menu.recipeLabel}
              </p>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white/60 transition-colors group-hover:border-[#48C92B]/40 group-hover:bg-[#48C92B] group-hover:text-[#0A0A0A]">
                <Plus className="h-3.5 w-3.5" />
              </span>
            </div>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 text-[0.72rem] text-white/50 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5 text-[#48C92B]" />
          Reset Stok Demo
        </button>
        <span className="font-mono text-[0.62rem] text-white/35">
          Auto Refresh Real-time
        </span>
      </div>
    </div>
  );
};
