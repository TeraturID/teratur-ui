import React from "react";
import { Button } from "antd";
import type { InventoryItem } from "@/features/inventori/types";

interface StockHistoryContentProps {
  historyItem: InventoryItem;
  onClose: () => void;
}

export const StockHistoryContent: React.FC<StockHistoryContentProps> = ({
  historyItem,
  onClose,
}) => {
  return (
    <div className="space-y-4 pt-2">
      <div className="grid grid-cols-3 gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-xs">
        <div>
          <span className="text-slate-400 block font-medium">SKU Item:</span>
          <span className="font-mono font-bold text-slate-800">
            {historyItem.sku}
          </span>
        </div>
        <div>
          <span className="text-slate-400 block font-medium">
            Lokasi Penyimpanan:
          </span>
          <span className="font-bold text-slate-800">
            {historyItem.lokasiGudang}
          </span>
        </div>
        <div>
          <span className="text-slate-400 block font-medium">
            Stok Fisik Saat Ini:
          </span>
          <span className="font-extrabold text-[#337DBC]">
            {historyItem.stokFisik.toLocaleString("id-ID")}{" "}
            {historyItem.satuan}
          </span>
        </div>
      </div>

      <div className="border border-slate-200/80 rounded-xl overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-100 text-slate-600 font-bold border-b border-slate-200">
            <tr>
              <th className="px-4 py-2.5">Waktu & Ref</th>
              <th className="px-4 py-2.5">Tipe Mutasi</th>
              <th className="px-4 py-2.5 text-right">Perubahan Qty</th>
              <th className="px-4 py-2.5 text-right">Saldo Akhir</th>
              <th className="px-4 py-2.5">Catatan / Operator</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <tr className="hover:bg-slate-50/60">
              <td className="px-4 py-2.5">
                <div className="font-semibold text-slate-800">
                  Hari ini, 14:20 WIB
                </div>
                <div className="text-[10px] font-mono text-slate-400">
                  TRX-POS-8921
                </div>
              </td>
              <td className="px-4 py-2.5">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700">
                  Penjualan Kasir
                </span>
              </td>
              <td className="px-4 py-2.5 text-right font-bold text-rose-600">
                -2 {historyItem.satuan}
              </td>
              <td className="px-4 py-2.5 text-right font-medium text-slate-800">
                {historyItem.stokFisik.toLocaleString("id-ID")}{" "}
                {historyItem.satuan}
              </td>
              <td className="px-4 py-2.5 text-slate-600">
                <div>Dipotong resep Es Kopi Susu</div>
                <div className="text-[10px] text-slate-400">
                  Kasir: Salsabila
                </div>
              </td>
            </tr>
            <tr className="hover:bg-slate-50/60">
              <td className="px-4 py-2.5">
                <div className="font-semibold text-slate-800">
                  Kemarin, 09:15 WIB
                </div>
                <div className="text-[10px] font-mono text-slate-400">
                  PO-RESTOCK-041
                </div>
              </td>
              <td className="px-4 py-2.5">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700">
                  Pembelian Masuk
                </span>
              </td>
              <td className="px-4 py-2.5 text-right font-bold text-emerald-600">
                +10 {historyItem.satuan}
              </td>
              <td className="px-4 py-2.5 text-right font-medium text-slate-800">
                {(historyItem.stokFisik + 2).toLocaleString("id-ID")}{" "}
                {historyItem.satuan}
              </td>
              <td className="px-4 py-2.5 text-slate-600">
                <div>Penerimaan faktur supplier</div>
                <div className="text-[10px] text-slate-400">
                  Penerima: Rian Hidayat
                </div>
              </td>
            </tr>
            <tr className="hover:bg-slate-50/60">
              <td className="px-4 py-2.5">
                <div className="font-semibold text-slate-800">
                  3 hari lalu, 18:00 WIB
                </div>
                <div className="text-[10px] font-mono text-slate-400">
                  OPN-AUDIT-012
                </div>
              </td>
              <td className="px-4 py-2.5">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700">
                  Stock Opname
                </span>
              </td>
              <td className="px-4 py-2.5 text-right font-bold text-slate-600">
                Penyesuaian
              </td>
              <td className="px-4 py-2.5 text-right font-medium text-slate-800">
                {(historyItem.stokFisik - 8).toLocaleString("id-ID")}{" "}
                {historyItem.satuan}
              </td>
              <td className="px-4 py-2.5 text-slate-600">
                <div>Hasil audit stok harian</div>
                <div className="text-[10px] text-slate-400">
                  Supervisor: Bayu W.
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="flex justify-end pt-2">
        <Button onClick={onClose}>Tutup</Button>
      </div>
    </div>
  );
};
