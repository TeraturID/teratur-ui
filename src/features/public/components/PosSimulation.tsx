import React, { useState } from "react";
import { Flattext } from "@/shared/ui/Flattext";
import {
  INITIAL_STOCK,
  type Recipe,
  type SimulationMenu,
  type StockState,
} from "@/features/public/data/posSimulation";
import { PosSimulationMenu } from "./PosSimulationMenu";
import { PosStockMonitor } from "./PosStockMonitor";

export const PosSimulation: React.FC = () => {
  const [currentStock, setCurrentStock] = useState<StockState>(INITIAL_STOCK);
  const [txCount, setTxCount] = useState(0);
  const [logs, setLogs] = useState<string[]>([
    `[${new Date().toLocaleTimeString("id-ID")}] > System TERATUR POS Siap. Silakan klik menu di samping untuk menguji Auto Stock Deduction...`,
  ]);

  const handleSimulateTransaction = (
    menuName: string,
    price: number,
    recipe: Recipe
  ) => {
    const missing: string[] = [];
    if (recipe.kopi && currentStock.kopi < recipe.kopi)
      missing.push("Biji Kopi");
    if (recipe.susu && currentStock.susu < recipe.susu) missing.push("Susu UHT");
    if (recipe.matcha && currentStock.matcha < recipe.matcha)
      missing.push("Bubuk Matcha");

    const time = new Date().toLocaleTimeString("id-ID");

    if (missing.length > 0) {
      setLogs((prev) => [
        `[${time}] ⚠️ Transaksi Batal (${menuName}): Stok ${missing.join(", ")} habis! Peringatan JIT dipicu.`,
        ...prev.slice(0, 15),
      ]);
      alert(
        `Stok ${missing.join(", ")} tidak mencukupi! Peringatan pengadaan bahan (JIT) otomatis dipicu.`
      );
      return;
    }

    setCurrentStock((prev) => ({
      kopi: recipe.kopi ? prev.kopi - recipe.kopi : prev.kopi,
      susu: recipe.susu ? prev.susu - recipe.susu : prev.susu,
      matcha: recipe.matcha ? prev.matcha - recipe.matcha : prev.matcha,
    }));

    const newTx = txCount + 1;
    setTxCount(newTx);
    setLogs((prev) => [
      `[${time}] ✅ [TX #${newTx}] ${menuName} (Rp ${price.toLocaleString("id-ID")}) -> Auto Stock Deduction Berhasil!`,
      ...prev.slice(0, 15),
    ]);
  };

  const handleResetSimulation = () => {
    setCurrentStock(INITIAL_STOCK);
    setTxCount(0);
    const time = new Date().toLocaleTimeString("id-ID");
    setLogs((prev) => [
      `[${time}] 🔄 Stok demo telah di-reset ke kondisi awal (Kopi 1000g, Susu 2000ml, Matcha 500g).`,
      ...prev.slice(0, 15),
    ]);
  };

  const handleSimulateMenu = (menu: SimulationMenu) =>
    handleSimulateTransaction(menu.txName, menu.price, menu.recipe);

  return (
    <section id="simulasi" className="py-10 sm:py-16">
      <div className="p-2 py-2 sm:p-2 sm:py-2 mb-2">
        <Flattext text="SIMULASI STOK OTOMATIS" />
      </div>

      <div
        className="bg-slate-900 text-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 shadow-2xl border border-slate-800"
        data-reveal="fade-up"
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6 border-b border-slate-800 pb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold mt-2">
              Simulasi Real-Time Auto Stock Deduction
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Klik menu pesanan di bawah untuk melihat stok bahan baku terpotong
              secara otomatis &amp; presisi!
            </p>
          </div>
          <div className="text-xs text-slate-400 bg-slate-800/90 px-3.5 py-2 rounded-xl border border-slate-700 shrink-0 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>
              <strong className="text-slate-200">Kasir Shift 1:</strong> Siti
              Rahma (Aktif)
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <PosSimulationMenu
            onSimulate={handleSimulateMenu}
            onReset={handleResetSimulation}
          />
          <PosStockMonitor
            currentStock={currentStock}
            txCount={txCount}
            logs={logs}
          />
        </div>
      </div>
    </section>
  );
};
