import type { TableProps } from "antd";
import { Clock, Eye, Store, UserCheck } from "lucide-react";
import type { TransactionRecord } from "../types";

const paymentColorMap: Record<
  TransactionRecord["metodePembayaran"],
  string
> = {
  QRIS: "bg-[#EBF3FF] text-[#0066FF] border-[#0066FF]/20",
  Tunai: "bg-[#ECFAE9] text-[#1D7F0E] border-[#48C92B]/30",
  "Kartu Debit": "bg-[#EBF3FF] text-[#0066FF] border-[#0066FF]/20",
  "Transfer Bank": "bg-[#EBF3FF] text-[#0052CC] border-[#0066FF]/20",
  Lainnya: "bg-[#F6F6F6] text-[#525252] border-[#E2E2E2]",
};

export const createTransaksiColumns = (
  onViewDetail: (record: TransactionRecord) => void,
): TableProps<TransactionRecord>["columns"] => [
  {
    title: "No. Struk / Nota",
    dataIndex: "noNota",
    key: "noNota",
    render: (noNota: string, record: TransactionRecord) => (
      <div>
        <div className="font-mono font-bold text-xs text-[#0066FF]">
          {noNota}
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-[#525252] mt-0.5">
          <Clock className="w-3 h-3 text-[#525252]" /> {record.waktu}
        </div>
      </div>
    ),
  },
  {
    title: "Kasir & Outlet",
    dataIndex: "kasir",
    key: "kasir",
    render: (kasir: string, record: TransactionRecord) => (
      <div className="text-xs">
        <div className="font-semibold text-[#0A0A0A] flex items-center gap-1">
          <UserCheck className="w-3.5 h-3.5 text-[#1D7F0E]" /> {kasir}
        </div>
        <div className="text-[11px] text-[#525252] flex items-center gap-1 mt-0.5">
          <Store className="w-3 h-3 text-[#0066FF]" /> {record.tipePesanan}
        </div>
      </div>
    ),
  },
  {
    title: "Metode Pembayaran",
    dataIndex: "metodePembayaran",
    key: "metodePembayaran",
    render: (metode: TransactionRecord["metodePembayaran"]) => (
      <span
        className={`text-xs font-bold px-2.5 py-1 rounded-full border ${paymentColorMap[metode]}`}
      >
        {metode}
      </span>
    ),
  },
  {
    title: "Item Penjualan",
    key: "items",
    render: (_: unknown, record: TransactionRecord) => (
      <div className="text-xs space-y-0.5">
        <div className="font-medium text-[#0A0A0A]">
          {record.items[0]?.namaItem}{" "}
          {record.items.length > 1 && (
            <span className="text-[#0066FF] font-bold">
              +{record.items.length - 1} item lagi
            </span>
          )}
        </div>
        <div className="text-[10px] text-[#525252]">
          Total {record.items.reduce((sum, i) => sum + i.jumlah, 0)} porsi/pcs
        </div>
      </div>
    ),
  },
  {
    title: "Total Transaksi",
    dataIndex: "totalBayar",
    key: "totalBayar",
    sorter: (a: TransactionRecord, b: TransactionRecord) =>
      a.totalBayar - b.totalBayar,
    render: (val: number, record: TransactionRecord) => (
      <div>
        <div className="font-extrabold text-sm text-[#0A0A0A]">
          Rp {val.toLocaleString("id-ID")}
        </div>
        {record.diskon > 0 && (
          <div className="text-[10px] text-[#DC2626]">
            Hemat diskon: Rp {record.diskon.toLocaleString("id-ID")}
          </div>
        )}
      </div>
    ),
  },
  {
    title: "Aksi",
    key: "aksi",
    render: (_: unknown, record: TransactionRecord) => (
      <button
        onClick={() => onViewDetail(record)}
        className="flex items-center gap-1 text-xs font-bold text-[#0066FF] hover:bg-[#EBF3FF] px-2.5 py-1.5 rounded-lg transition"
      >
        <Eye className="w-3.5 h-3.5" /> Struk
      </button>
    ),
  },
];
