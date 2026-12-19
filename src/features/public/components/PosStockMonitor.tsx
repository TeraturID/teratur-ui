import React from "react";
import { Cpu } from "lucide-react";
import {
  INITIAL_STOCK,
  type StockState,
} from "@/features/public/data/posSimulation";
import { StockBar } from "./StockBar";

interface PosStockMonitorProps {
  currentStock: StockState;
  txCount: number;
  logs: string[];
}

export const PosStockMonitor: React.FC<PosStockMonitorProps> = ({
  currentStock,
  txCount,
  logs,
}) => {
  return (
    <div className="lg:col-span-7 bg-slate-950 rounded-xl p-4 sm:p-5 border border-slate-800 space-y-3.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-bold text-emerald-400 flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5" /> INVENTORY LIVE MONITOR
        </span>
        <span className="text-[10px] bg-slate-800 text-slate-200 px-2.5 py-1 rounded font-mono border border-slate-700">
          {txCount} Transaksi Selesai
        </span>
      </div>

      <div className="space-y-3 text-xs">
        <StockBar
          label="Biji Kopi Arabika"
          valueText={`${currentStock.kopi}g / ${INITIAL_STOCK.kopi}g`}
          valueClass="text-amber-400"
          barClass="bg-amber-500"
          percentage={(currentStock.kopi / INITIAL_STOCK.kopi) * 100}
        />
        <StockBar
          label="Susu UHT Fresh"
          valueText={`${currentStock.susu}ml / ${INITIAL_STOCK.susu}ml`}
          valueClass="text-emerald-400"
          barClass="bg-[#84C163]"
          percentage={(currentStock.susu / INITIAL_STOCK.susu) * 100}
        />
        <StockBar
          label="Bubuk Matcha Grade A"
          valueText={`${currentStock.matcha}g / ${INITIAL_STOCK.matcha}g`}
          valueClass="text-teal-400"
          barClass="bg-teal-500"
          percentage={(currentStock.matcha / INITIAL_STOCK.matcha) * 100}
        />
      </div>

      <div className="text-[10px] sm:text-[11px] font-mono bg-slate-900/90 p-3 rounded-lg border border-slate-800 text-slate-300 h-20 overflow-y-auto hide-scrollbar space-y-1">
        {logs.map((logMsg, i) => (
          <div
            key={i}
            className={
              logMsg.includes("⚠️")
                ? "text-rose-400"
                : logMsg.includes("✅")
                  ? "text-emerald-300"
                  : "text-slate-400"
            }
          >
            {logMsg}
          </div>
        ))}
      </div>
    </div>
  );
};
