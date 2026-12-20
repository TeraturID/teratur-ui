import React from "react";
import { Alert, Button, Spin } from "antd";
import { useInventoryMovements } from "@/features/inventori/hooks/useInventory";
import type { InventoryItem } from "@/features/inventori/types";

interface StockHistoryContentProps {
  historyItem: InventoryItem;
  onClose: () => void;
}

const MOVEMENT_LABELS: Record<string, { label: string; className: string }> = {
  purchase_in: {
    label: "Pembelian Masuk",
    className: "bg-[#ECFAE9] text-[#1D7F0E]",
  },
  adjustment_in: {
    label: "Penyesuaian Masuk",
    className: "bg-[#ECFAE9] text-[#1D7F0E]",
  },
  adjustment_out: {
    label: "Penyesuaian Keluar",
    className: "bg-amber-50 text-amber-700",
  },
  sale_out: { label: "Penjualan Kasir", className: "bg-amber-50 text-amber-700" },
  sale_void_in: {
    label: "Void Penjualan",
    className: "bg-[#EBF3FF] text-[#0066FF]",
  },
  transfer_out: {
    label: "Transfer Keluar",
    className: "bg-[#EBF3FF] text-[#0052CC]",
  },
  transfer_in: {
    label: "Transfer Masuk",
    className: "bg-[#EBF3FF] text-[#0052CC]",
  },
  opname: { label: "Stock Opname", className: "bg-[#EBF3FF] text-[#0066FF]" },
  waste_out: {
    label: "Waste / Barang Rusak",
    className: "bg-rose-50 text-rose-700",
  },
};

const formatDateTime = (value?: string) => {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return (
    new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Jakarta",
    }).format(date) + " WIB"
  );
};

const formatRupiah = (value: number) =>
  "Rp " + Math.round(value || 0).toLocaleString("id-ID");

export const StockHistoryContent: React.FC<StockHistoryContentProps> = ({
  historyItem,
  onClose,
}) => {
  const itemType =
    historyItem.tipe === "Bahan Baku" ? "ingredient" : "finished_good";
  const { data, isLoading, isError } = useInventoryMovements(
    itemType,
    historyItem.id,
    { limit: 50 },
  );
  const movements = data?.data ?? [];

  return (
    <div className="space-y-4 pt-2">
      <div className="grid grid-cols-3 gap-3 p-3 bg-[#F6F6F6] rounded-xl border border-[#E2E2E2]/80 text-xs">
        <div>
          <span className="text-[#525252] block font-medium">SKU Item:</span>
          <span className="font-mono font-bold text-[#0A0A0A]">
            {historyItem.sku}
          </span>
        </div>
        <div>
          <span className="text-[#525252] block font-medium">
            Lokasi Penyimpanan:
          </span>
          <span className="font-bold text-[#0A0A0A]">
            {historyItem.lokasiGudang}
          </span>
        </div>
        <div>
          <span className="text-[#525252] block font-medium">
            Stok Fisik Saat Ini:
          </span>
          <span className="font-extrabold text-[#0066FF]">
            {historyItem.stokFisik.toLocaleString("id-ID")}{" "}
            {historyItem.satuan}
          </span>
        </div>
      </div>

      {isError && (
        <Alert
          type="error"
          showIcon
          message="Gagal memuat riwayat mutasi stok dari server."
        />
      )}

      <div className="border border-[#E2E2E2]/80 rounded-xl overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#F6F6F6] text-[#525252] font-bold border-b border-[#E2E2E2]">
            <tr>
              <th className="px-4 py-2.5">Waktu & Ref</th>
              <th className="px-4 py-2.5">Tipe Mutasi</th>
              <th className="px-4 py-2.5 text-right">Perubahan Qty</th>
              <th className="px-4 py-2.5 text-right">Nilai</th>
              <th className="px-4 py-2.5">Catatan</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E2E2]">
            {isLoading ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center">
                  <Spin />
                  <p className="text-xs text-[#525252] mt-2">
                    Memuat riwayat mutasi dari server...
                  </p>
                </td>
              </tr>
            ) : movements.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-8 text-center text-[#525252]"
                >
                  Belum ada riwayat mutasi stok untuk item ini.
                </td>
              </tr>
            ) : (
              movements.map((movement) => {
                const qty = Number(movement.qty) || 0;
                const meta = MOVEMENT_LABELS[movement.type] || {
                  label: movement.type,
                  className: "bg-[#F6F6F6] text-[#525252]",
                };
                const ref = [movement.refType, movement.refId]
                  .filter(Boolean)
                  .join(" • ");
                return (
                  <tr key={movement.id} className="hover:bg-[#F6F6F6]/60">
                    <td className="px-4 py-2.5">
                      <div className="font-semibold text-[#0A0A0A]">
                        {formatDateTime(
                          movement.occurredAt || movement.createdAt,
                        )}
                      </div>
                      <div className="text-[10px] font-mono text-[#525252]">
                        {ref || "-"}
                      </div>
                    </td>
                    <td className="px-4 py-2.5">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${meta.className}`}
                      >
                        {meta.label}
                      </span>
                    </td>
                    <td
                      className={`px-4 py-2.5 text-right font-bold ${
                        qty >= 0 ? "text-[#1D7F0E]" : "text-rose-600"
                      }`}
                    >
                      {qty > 0 ? "+" : ""}
                      {qty.toLocaleString("id-ID")} {historyItem.satuan}
                    </td>
                    <td className="px-4 py-2.5 text-right font-medium text-[#0A0A0A]">
                      {formatRupiah(Number(movement.amountIdr) || 0)}
                    </td>
                    <td className="px-4 py-2.5 text-[#525252]">
                      {movement.notes || "-"}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end pt-2">
        <Button onClick={onClose}>Tutup</Button>
      </div>
    </div>
  );
};
