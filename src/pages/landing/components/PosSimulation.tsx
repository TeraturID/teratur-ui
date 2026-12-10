import React, { useState } from "react";
import { Cpu, RotateCcw } from "lucide-react";
import { Flattext } from "../../../components";

interface Recipe {
  kopi?: number;
  susu?: number;
  matcha?: number;
}

const PosSimulation: React.FC = () => {
  const initialStock = { kopi: 1000, susu: 2000, matcha: 500 };
  const [currentStock, setCurrentStock] = useState(initialStock);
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
    if (recipe.susu && currentStock.susu < recipe.susu)
      missing.push("Susu UHT");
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
    setCurrentStock(initialStock);
    setTxCount(0);
    const time = new Date().toLocaleTimeString("id-ID");
    setLogs((prev) => [
      `[${time}] 🔄 Stok demo telah di-reset ke kondisi awal (Kopi 1000g, Susu 2000ml, Matcha 500g).`,
      ...prev.slice(0, 15),
    ]);
  };

  return (
    <section id="simulasi" className="py-10 sm:py-16">
      <div className="p-2 py-2 sm:p-2 sm:py-2 mb-2">
        <Flattext text="SIMULASI STOK OTOMATIS" />
      </div>

      <div
        className="bg-slate-900 text-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 shadow-2xl border border-slate-800"
        data-aos="fade-up"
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

        {/* Responsive Simulation Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left: Order Menu Buttons */}
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-semibold text-slate-300">
              Pilih Pesanan Masuk (Simulasi):
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() =>
                  handleSimulateTransaction("Kopi Susu Gula Aren", 18000, {
                    kopi: 18,
                    susu: 120,
                  })
                }
                className="bg-slate-800 hover:bg-slate-700/80 text-left p-3.5 rounded-xl border border-slate-700 transition-all active:scale-95 flex flex-col justify-between group hover:border-[#84C163]/50"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-xs sm:text-sm text-white group-hover:text-[#84C163] transition-colors">
                    Kopi Susu Aren
                  </span>
                  <span className="text-[10px] font-bold bg-[#84C163]/20 text-[#84C163] px-2 py-0.5 rounded">
                    Rp 18K
                  </span>
                </div>
                <p className="text-[10px] text-slate-400">
                  Resep: Kopi 18g, Susu 120ml
                </p>
              </button>

              <button
                onClick={() =>
                  handleSimulateTransaction("Matcha Latte", 22000, {
                    matcha: 12,
                    susu: 150,
                  })
                }
                className="bg-slate-800 hover:bg-slate-700/80 text-left p-3.5 rounded-xl border border-slate-700 transition-all active:scale-95 flex flex-col justify-between group hover:border-[#84C163]/50"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-xs sm:text-sm text-white group-hover:text-[#84C163] transition-colors">
                    Matcha Latte
                  </span>
                  <span className="text-[10px] font-bold bg-[#84C163]/20 text-[#84C163] px-2 py-0.5 rounded">
                    Rp 22K
                  </span>
                </div>
                <p className="text-[10px] text-slate-400">
                  Resep: Matcha 12g, Susu 150ml
                </p>
              </button>

              <button
                onClick={() =>
                  handleSimulateTransaction("Espresso Double Shot", 15000, {
                    kopi: 18,
                  })
                }
                className="bg-slate-800 hover:bg-slate-700/80 text-left p-3.5 rounded-xl border border-slate-700 transition-all active:scale-95 flex flex-col justify-between sm:col-span-2 group hover:border-[#84C163]/50"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-xs sm:text-sm text-white group-hover:text-[#84C163] transition-colors">
                    Espresso Double Shot
                  </span>
                  <span className="text-[10px] font-bold bg-[#84C163]/20 text-[#84C163] px-2 py-0.5 rounded">
                    Rp 15K
                  </span>
                </div>
                <p className="text-[10px] text-slate-400">
                  Resep: Kopi 18g murni (Tanpa Susu)
                </p>
              </button>
            </div>

            {/* Quick Reset */}
            <div className="flex items-center justify-between pt-1">
              <button
                onClick={handleResetSimulation}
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

          {/* Right: Stock Monitor Panel */}
          <div className="lg:col-span-7 bg-slate-950 rounded-xl p-4 sm:p-5 border border-slate-800 space-y-3.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-emerald-400 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" /> INVENTORY LIVE MONITOR
              </span>
              <span className="text-[10px] bg-slate-800 text-slate-200 px-2.5 py-1 rounded font-mono border border-slate-700">
                {txCount} Transaksi Selesai
              </span>
            </div>

            {/* Stock Progress Bars */}
            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between text-[11px] font-semibold mb-1">
                  <span className="text-slate-300">Biji Kopi Arabika</span>
                  <span className="text-amber-400 font-mono">
                    {currentStock.kopi}g / {initialStock.kopi}g
                  </span>
                </div>
                <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-500 transition-all duration-300 rounded-full"
                    style={{
                      width: `${Math.max(0, (currentStock.kopi / initialStock.kopi) * 100)}%`,
                    }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-semibold mb-1">
                  <span className="text-slate-300">Susu UHT Fresh</span>
                  <span className="text-emerald-400 font-mono">
                    {currentStock.susu}ml / {initialStock.susu}ml
                  </span>
                </div>
                <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#84C163] transition-all duration-300 rounded-full"
                    style={{
                      width: `${Math.max(0, (currentStock.susu / initialStock.susu) * 100)}%`,
                    }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-semibold mb-1">
                  <span className="text-slate-300">Bubuk Matcha Grade A</span>
                  <span className="text-teal-400 font-mono">
                    {currentStock.matcha}g / {initialStock.matcha}g
                  </span>
                </div>
                <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-teal-500 transition-all duration-300 rounded-full"
                    style={{
                      width: `${Math.max(0, (currentStock.matcha / initialStock.matcha) * 100)}%`,
                    }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Console Log */}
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
        </div>
      </div>
    </section>
  );
};

export default PosSimulation;
