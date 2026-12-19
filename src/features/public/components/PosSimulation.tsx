import React, { useState } from "react";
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
    recipe: Recipe,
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
        `Stok ${missing.join(", ")} tidak mencukupi! Peringatan pengadaan bahan (JIT) otomatis dipicu.`,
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
    <section
      id="simulasi"
      className="relative overflow-hidden bg-[#030303] text-white"
    >
      <div className="site-dot-grid pointer-events-none absolute inset-0 opacity-15" />
      <div className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-[#006aff]/15 blur-[120px]" />

      <div className="public-container relative py-[clamp(4rem,7.5vw,7.5rem)]">
        <div
          className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end"
          data-reveal="fade-up"
        >
          <div className="lg:col-span-8">
            <span className="public-eyebrow text-[#84c163]">
              SIMULASI STOK OTOMATIS
            </span>
            <h2 className="public-h2 mt-4 max-w-3xl">
              Simulasi Real-Time Auto Stock Deduction
            </h2>
            <p className="mt-4 max-w-2xl text-[0.92rem] leading-relaxed text-white/55">
              Klik menu pesanan di bawah untuk melihat stok bahan baku terpotong
              secara otomatis &amp; presisi!
            </p>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2.5 text-[0.72rem] text-white/65">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#84c163] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#84c163]" />
              </span>
              <span>
                <strong className="font-semibold text-white">
                  Kasir Shift 1:
                </strong>{" "}
                Siti Rahma (Aktif)
              </span>
            </div>
          </div>
        </div>

        <div
          className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-4 sm:p-6 lg:p-8"
          data-reveal="fade-up"
          data-reveal-delay="100"
        >
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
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
      </div>
    </section>
  );
};
