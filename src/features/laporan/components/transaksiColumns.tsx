import type { TableProps } from "antd";
import { Clock, Eye, Store, UserCheck } from "lucide-react";
import type { TransactionRecord } from "../types";

const paymentColorMap: Record<
  TransactionRecord["metodePembayaran"],
  string
> = {
  QRIS: "bg-teal-50 text-teal-700 border-teal-200",
  Tunai: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Kartu Debit": "bg-blue-50 text-blue-700 border-blue-200",
  "Transfer Bank": "bg-purple-50 text-purple-700 border-purple-200",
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
        <div className="font-mono font-bold text-xs text-[#337DBC]">
          {noNota}
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-[#94A3B8] mt-0.5">
          <Clock className="w-3 h-3 text-[#94A3B8]" /> {record.waktu}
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
        <div className="font-semibold text-[#1E293B] flex items-center gap-1">
          <UserCheck className="w-3.5 h-3.5 text-[#84C163]" /> {kasir}
        </div>
        <div className="text-[11px] text-[#94A3B8] flex items-center gap-1 mt-0.5">
          <Store className="w-3 h-3 text-[#337DBC]" /> {record.tipePesanan}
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
        <div className="font-medium text-[#334155]">
          {record.items[0]?.namaItem}{" "}
          {record.items.length > 1 && (
            <span className="text-[#337DBC] font-bold">
              +{record.items.length - 1} item lagi
            </span>
          )}
        </div>
        <div className="text-[10px] text-[#94A3B8]">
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
        <div className="font-extrabold text-sm text-[#1E293B]">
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
        className="flex items-center gap-1 text-xs font-bold text-[#337DBC] hover:bg-[#EFF6FF] px-2.5 py-1.5 rounded-lg transition"
      >
        <Eye className="w-3.5 h-3.5" /> Struk
      </button>
    ),
  },
];
