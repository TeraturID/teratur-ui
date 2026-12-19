import React from "react";
import { RotateCcw } from "lucide-react";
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
    <div className="lg:col-span-5 space-y-3">
      <p className="text-xs font-semibold text-slate-300">
        Pilih Pesanan Masuk (Simulasi):
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {SIMULATION_MENUS.map((menu) => (
          <button
            key={menu.label}
            onClick={() => onSimulate(menu)}
            className={`bg-slate-800 hover:bg-slate-700/80 text-left p-3.5 rounded-xl border border-slate-700 transition-[background-color,border-color,translate,scale,box-shadow] duration-200 ease-out active:scale-[0.98] flex flex-col justify-between group hover:-translate-y-0.5 hover:shadow-lg hover:border-[#84C163]/50 ${
              menu.wide ? "sm:col-span-2" : ""
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-xs sm:text-sm text-white group-hover:text-[#84C163] transition-colors">
                {menu.label}
              </span>
              <span className="text-[10px] font-bold bg-[#84C163]/20 text-[#84C163] px-2 py-0.5 rounded">
                {menu.priceLabel}
              </span>
            </div>
            <p className="text-[10px] text-slate-400">{menu.recipeLabel}</p>
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between pt-1">
        <button
          onClick={onReset}
          className="text-xs text-slate-400 hover:text-white underline transition-colors flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#84C163]" />
          Reset Stok Demo
        </button>
        <span className="text-[11px] text-slate-500 font-mono">
          Auto Refresh Real-time
        </span>
      </div>
    </div>
  );
};
