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
    <div className="min-w-0 space-y-4 rounded-2xl border border-white/10 bg-[#0A0A0A] p-4 sm:p-5 lg:col-span-7">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[0.7rem]">
        <span className="flex items-center gap-1.5 font-bold tracking-[0.06em] text-[#48C92B]">
          <Cpu className="h-3.5 w-3.5" /> INVENTORY LIVE MONITOR
        </span>
        <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-[0.62rem] text-white/70">
          {txCount} Transaksi Selesai
        </span>
      </div>

      <div className="space-y-3.5">
        <StockBar
          label="Biji Kopi Arabika"
          valueText={`${currentStock.kopi}g / ${INITIAL_STOCK.kopi}g`}
          valueClass="text-amber-300"
          barClass="bg-amber-400"
          percentage={(currentStock.kopi / INITIAL_STOCK.kopi) * 100}
        />
        <StockBar
          label="Susu UHT Fresh"
          valueText={`${currentStock.susu}ml / ${INITIAL_STOCK.susu}ml`}
          valueClass="text-[#48C92B]"
          barClass="bg-[#48C92B]"
          percentage={(currentStock.susu / INITIAL_STOCK.susu) * 100}
        />
        <StockBar
          label="Bubuk Matcha Grade A"
          valueText={`${currentStock.matcha}g / ${INITIAL_STOCK.matcha}g`}
          valueClass="text-[#EBF3FF]"
          barClass="bg-[#0066FF]"
          percentage={(currentStock.matcha / INITIAL_STOCK.matcha) * 100}
        />
      </div>

      <div className="hide-scrollbar h-24 space-y-1 overflow-y-auto break-words rounded-xl border border-white/10 bg-white/[0.03] p-3 font-mono text-[0.64rem] leading-relaxed text-white/45 sm:text-[0.68rem]">
        {logs.map((logMsg, i) => (
          <div
            key={i}
            className={
              logMsg.includes("⚠️")
                ? "text-rose-300"
                : logMsg.includes("✅")
                  ? "text-[#48C92B]"
                  : "text-white/45"
            }
          >
            {logMsg}
          </div>
        ))}
      </div>
    </div>
  );
};
