import type { OrderType, PaymentMethod, Sale } from "@/shared/types/api";
import type { TransactionRecord } from "../types";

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

const labelToPayment: Record<string, PaymentMethod> = {
  QRIS: "qris",
  Tunai: "cash",
  "Kartu Debit": "debit",
  "Transfer Bank": "bank_transfer",
};

const labelToOrderType: Record<string, OrderType> = {
  "Dine In": "dine_in",
  Takeaway: "takeaway",
  "Delivery / Online": "delivery",
};

export const toApiPaymentMethod = (
  label: string,
): PaymentMethod | undefined => labelToPayment[label];

export const toApiOrderType = (label: string): OrderType | undefined =>
  labelToOrderType[label];

const formatSoldAt = (sale: Sale) => {
  if (sale.soldAtDisplay) return sale.soldAtDisplay;
  if (!sale.soldAt) return "-";
  const date = new Date(sale.soldAt);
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

export const mapSalesToTransactions = (
  sales: Sale[] | undefined,
): TransactionRecord[] =>
  (sales ?? []).map((s) => ({
    id: s.id,
    noNota: s.noNota,
    waktu: formatSoldAt(s),
    kasir: s.cashier?.name || "-",
    tipePesanan: orderTypeMap[s.orderType] || "Lainnya",
    metodePembayaran: payMethodMap[s.paymentMethod] || "Lainnya",
    subtotal: Number(s.subtotalIdr) || 0,
    diskon: Number(s.discountIdr) || 0,
    pajak: Number(s.taxIdr) || 0,
    totalBayar: Number(s.totalIdr) || 0,
    statusPembayaran: statusMap[s.status] || "Pending",
    items: (s.items || []).map((it) => ({
      namaItem: it.name,
      hargaSatuan: Number(it.unitPriceIdr) || 0,
      jumlah: Number(it.qty) || 1,
      totalHarga:
        Number(it.lineTotalIdr) ||
        Number(it.unitPriceIdr) * Number(it.qty) ||
        0,
    })),
  }));
