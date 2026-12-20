import React from "react";
import { CreditCard } from "lucide-react";

interface BillingHeaderProps {
  billingCycle: "monthly" | "annually";
  onChangeCycle: (cycle: "monthly" | "annually") => void;
}

export const BillingHeader: React.FC<BillingHeaderProps> = ({
  billingCycle,
  onChangeCycle,
}) => (
  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-r from-[#0066FF]/10 via-[#48C92B]/10 to-amber-500/10 p-5 rounded-2xl border border-[#E2E2E2]">
    <div>
      <h1 className="text-xl md:text-2xl font-bold text-[#0A0A0A] flex items-center gap-2">
        <CreditCard className="w-6 h-6 text-[#0066FF]" />
        Langganan & Tagihan Usaha
      </h1>
      <p className="text-sm text-[#525252]">
        Kelola paket bisnis Teratur ID, kapasitas outlet aktif, kuota AI OCR
        struk, dan riwayat faktur pembayaran.
      </p>
    </div>

    <div className="flex items-center gap-2">
      <span className="text-xs font-bold text-[#525252]">
        Periode Tagihan:
      </span>
      <div className="bg-white p-1 rounded-xl border border-[#E2E2E2] flex items-center gap-1 text-xs font-bold">
        <button
          onClick={() => onChangeCycle("monthly")}
          className={`px-3 py-1.5 rounded-lg transition ${
            billingCycle === "monthly"
              ? "bg-[#0066FF] text-white"
              : "text-[#525252] hover:bg-[#F6F6F6]"
          }`}
        >
          Bulanan
        </button>
        <button
          onClick={() => onChangeCycle("annually")}
          className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1 ${
            billingCycle === "annually"
              ? "bg-[#48C92B] text-[#0A0A0A]"
              : "text-[#525252] hover:bg-[#F6F6F6]"
          }`}
        >
          Tahunan{" "}
          <span className="text-[10px] bg-white/20 px-1 rounded">
            Hemat 20%
          </span>
        </button>
      </div>
    </div>
  </div>
);
