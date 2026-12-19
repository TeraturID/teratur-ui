import type { Sale } from "@/shared/types/api";
import type { TransactionRecord } from "../types";
import { initialTransactions } from "./initialTransactions";

const payMethodMap: Record<string, TransactionRecord["metodePembayaran"]> = {
  cash: "Tunai",
  qris: "QRIS",
  debit: "Kartu Debit",
  bank_transfer: "Transfer Bank",
};

const orderTypeMap: Record<string, TransactionRecord["tipePesanan"]> = {
  dine_in: "Dine In",
  takeaway: "Takeaway",
  delivery: "Delivery / Online",
};

const statusMap: Record<string, TransactionRecord["statusPembayaran"]> = {
  paid: "Lunas",
  pending: "Pending",
  cancelled: "Dibatalkan",
};

export const mapSalesToTransactions = (sales: Sale[]): TransactionRecord[] =>
  sales && sales.length > 0
    ? sales.map((s) => ({
        id: s.id,
        noNota: s.noNota,
        waktu:
          s.soldAtDisplay ||
          (s.soldAt
            ? new Date(s.soldAt).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              }) + " WIB"
            : "Hari ini"),
        kasir: s.cashier?.name || "Kasir Utama",
        tipePesanan: orderTypeMap[s.orderType] || "Dine In",
        metodePembayaran: payMethodMap[s.paymentMethod] || "QRIS",
        subtotal: Number(s.subtotalIdr) || 0,
        diskon: Number(s.discountIdr) || 0,
        pajak: Number(s.taxIdr) || 0,
        totalBayar: Number(s.totalIdr) || 0,
        statusPembayaran: statusMap[s.status] || "Lunas",
        items: (s.items || []).map((it) => ({
          namaItem: it.name,
          hargaSatuan: Number(it.unitPriceIdr) || 0,
          jumlah: Number(it.qty) || 1,
          totalHarga:
            Number(it.lineTotalIdr) ||
            Number(it.unitPriceIdr) * Number(it.qty) ||
            0,
        })),
      }))
    : initialTransactions;
