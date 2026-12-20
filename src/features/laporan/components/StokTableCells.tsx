import React from "react";
import { Progress, Tag } from "antd";
import {
  AlertTriangle,
  ArrowDownLeft,
  ArrowUpRight,
  CheckCircle2,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import type { StockItem } from "../types";
import { isNeedReorder } from "../data/stockHelpers";

export const BarangCell: React.FC<{ record: StockItem }> = ({ record }) => (
  <div>
    <div className="font-bold text-[#0A0A0A] hover:text-[#0066FF] cursor-pointer transition">
      {record.namaBarang}
    </div>
    <div className="flex items-center gap-2 text-xs text-[#525252] mt-0.5">
      <span className="font-mono bg-[#F6F6F6] px-1.5 py-0.5 rounded border border-[#E2E2E2]">
        {record.kodeBarang}
      </span>
      <span>• {record.kategori}</span>
    </div>
  </div>
);

export const MutasiCell: React.FC<{ record: StockItem }> = ({ record }) => (
  <div className="text-xs space-y-0.5">
    <div className="flex items-center justify-between gap-3 text-[#525252]">
      <span>Awal:</span>
      <span className="font-semibold">
        {record.stokAwal} {record.satuan}
      </span>
    </div>
    <div className="flex items-center justify-between gap-3 text-[#1D7F0E]">
      <span className="flex items-center gap-0.5">
        <ArrowDownLeft className="w-3 h-3" /> Masuk:
      </span>
      <span className="font-semibold">+{record.masuk}</span>
    </div>
    <div className="flex items-center justify-between gap-3 text-[#DC2626]">
      <span className="flex items-center gap-0.5">
        <ArrowUpRight className="w-3 h-3" /> Keluar:
      </span>
      <span className="font-semibold">-{record.keluar}</span>
    </div>
  </div>
);

interface StokAkhirCellProps {
  stokAkhir: number;
  record: StockItem;
}

export const StokAkhirCell: React.FC<StokAkhirCellProps> = ({
  stokAkhir,
  record,
}) => {
  const base =
    record.ropTersedia && record.reorderPoint > 0
      ? record.reorderPoint * 2
      : Math.max(record.stokMin * 2, 1);
  const percent = Math.min(Math.round((stokAkhir / base) * 100), 100);
  let strokeColor = "#48C92B";
  if (record.statusStok === "Kritis") strokeColor = "#EF4444";
  if (record.statusStok === "Menipis") strokeColor = "#F59E0B";

  return (
    <div className="w-36">
      <div className="flex justify-between items-center mb-1">
        <span className="font-extrabold text-sm text-[#0A0A0A]">
          {stokAkhir}{" "}
          <span className="text-xs font-normal text-[#525252]">
            {record.satuan}
          </span>
        </span>
        <span className="text-[10px] text-[#525252]">
          Min: {record.stokMin}
        </span>
      </div>
      <Progress
        percent={percent}
        showInfo={false}
        strokeColor={strokeColor}
        size="small"
      />
      <div className="text-[10px] text-[#525252] mt-0.5 flex items-center justify-between">
        <span>Est. habis:</span>
        <span
          className={`font-bold ${record.estimasiHabisHari !== null && record.estimasiHabisHari <= 2 ? "text-[#DC2626]" : "text-[#0A0A0A]"}`}
        >
          {record.estimasiHabisHari === null
            ? "-"
            : `~${record.estimasiHabisHari} Hari`}
        </span>
      </div>
    </div>
  );
};

const statusColorMap: Record<
  StockItem["statusStok"],
  { color: string; text: string; icon: React.ReactNode }
> = {
  Aman: {
    color: "success",
    text: "Aman",
    icon: <CheckCircle2 className="w-3 h-3" />,
  },
  Menipis: {
    color: "warning",
    text: "Menipis",
    icon: <AlertTriangle className="w-3 h-3" />,
  },
  Kritis: {
    color: "error",
    text: "Stok Kritis",
    icon: <TrendingDown className="w-3 h-3" />,
  },
  Overstock: {
    color: "processing",
    text: "Overstock",
    icon: <TrendingUp className="w-3 h-3" />,
  },
};

export const StatusStokCell: React.FC<{
  status: StockItem["statusStok"];
}> = ({ status }) => {
  const st = statusColorMap[status];
  return (
    <Tag
      color={st.color}
      className="font-semibold rounded-full px-2.5 py-0.5 flex items-center gap-1 w-fit"
    >
      {st.icon} {st.text}
    </Tag>
  );
};

export const ReorderCell: React.FC<{ record: StockItem }> = ({ record }) => {
  if (!record.ropTersedia) {
    return (
      <div className="text-xs">
        <div className="flex items-center justify-between text-[#525252] mb-0.5">
          <span>Batas ROP:</span>
          <span className="font-semibold text-[#0A0A0A]">-</span>
        </div>
        <div className="text-[11px] text-[#525252] mt-1">
          ROP tidak tersedia pada paket Anda
        </div>
      </div>
    );
  }
  const needReorder = isNeedReorder(record);
  return (
    <div className="text-xs">
      <div className="flex items-center justify-between text-[#525252] mb-0.5">
        <span>Batas ROP:</span>
        <span className="font-semibold text-[#0A0A0A]">
          {record.reorderPoint} {record.satuan}
        </span>
      </div>
      {needReorder ? (
        <div className="bg-[#FFF5F5] border border-[#FCA5A5] p-1.5 rounded-lg mt-1 text-[11px]">
          <div className="text-[#DC2626] font-bold flex items-center gap-1">
            <ShoppingCart className="w-3 h-3" /> Saran Pesan: +
            {record.reorderRekomendasi} {record.satuan}
          </div>
          <div className="text-[#525252] text-[10px] mt-0.5">
            Supplier: {record.supplier}
          </div>
        </div>
      ) : (
        <div className="text-[#1D7F0E] text-[11px] font-medium flex items-center gap-1 mt-1">
          <CheckCircle2 className="w-3 h-3" /> Belum perlu order
        </div>
      )}
    </div>
  );
};

interface NilaiStokCellProps {
  val: number;
  record: StockItem;
}

export const NilaiStokCell: React.FC<NilaiStokCellProps> = ({ val, record }) => (
  <div>
    <div className="font-bold text-sm text-[#0A0A0A]">
      Rp {val.toLocaleString("id-ID")}
    </div>
    <div className="text-[10px] text-[#525252]">
      @ Rp {record.biayaPerSatuan.toLocaleString("id-ID")}/{record.satuan}
    </div>
  </div>
);
