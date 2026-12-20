import type { CreateExpensePayload } from "@/features/pengeluaran/hooks/useExpenses";
import { today } from "@/features/pengeluaran/data/constants";
import type {
  KategoriPengeluaran,
  PengeluaranFormValues,
  PengeluaranItem,
  StatusBayar,
} from "@/features/pengeluaran/types";
import type { Expense } from "@/shared/types/api";

export const CATEGORY_TO_API: Record<
  string,
  CreateExpensePayload["category"]
> = {
  "Bahan Baku": "raw_material",
  "Kemasan & Packaging": "packaging",
  "Biaya Operasional": "operational",
  "Gaji & Upah": "salary",
  "Utilitas (Listrik/Air/Gas)": "utilities",
  "Peralatan & Inventaris": "equipment",
  "Transportasi & Logistik": "transport",
  "Lain-lain": "other",
};

export const PAY_METHOD_TO_API: Record<
  string,
  CreateExpensePayload["paymentMethod"]
> = {
  Tunai: "cash",
  "Transfer Bank": "bank_transfer",
  QRIS: "qris",
  "Kartu Debit": "debit",
};

export const PAY_STATUS_TO_API: Record<
  string,
  CreateExpensePayload["payStatus"]
> = {
  Lunas: "paid",
  "Belum Bayar": "unpaid",
  Kredit: "credit",
};

const mapCategory = (category: string): KategoriPengeluaran => {
  if (category === "raw_material") return "Bahan Baku";
  if (category === "packaging") return "Kemasan & Packaging";
  if (category === "operational") return "Biaya Operasional";
  if (category === "salary") return "Gaji & Upah";
  if (category === "utilities") return "Utilitas (Listrik/Air/Gas)";
  if (category === "equipment") return "Peralatan & Inventaris";
  if (category === "transport") return "Transportasi & Logistik";
  return "Lain-lain";
};

export const mapExpenseToItem = (e: Expense): PengeluaranItem => ({
  id: e.id,
  tanggal: e.date,
  namaBarang: e.name,
  kategori: mapCategory(e.category),
  jumlah: e.qty,
  satuan: e.uom,
  hargaSatuan: e.unitPriceIdr,
  totalHarga: e.qty * e.unitPriceIdr,
  pemasok: e.supplierName || e.supplierId || "-",
  metodeBayar: (e.paymentMethod === "cash"
    ? "Tunai"
    : e.paymentMethod === "bank_transfer"
      ? "Transfer Bank"
      : e.paymentMethod === "debit"
        ? "Kartu Debit"
        : "QRIS") as PengeluaranItem["metodeBayar"],
  statusBayar: (e.payStatus === "paid"
    ? "Lunas"
    : e.payStatus === "unpaid"
      ? "Belum Bayar"
      : "Kredit") as StatusBayar,
  catatan: e.notes ?? undefined,
  inputMethod: e.inputMethod,
  receiptImageUrl: e.receiptImageUrl ?? undefined,
  receiptConfidence:
    e.receiptConfidence != null ? Number(e.receiptConfidence) : undefined,
  receiptNumber: e.receiptNumber ?? undefined,
});

const ALLOWED_UOMS: ReadonlyArray<CreateExpensePayload["uom"]> = [
  "ml",
  "gram",
  "kg",
  "pcs",
  "liter",
  "botol",
  "karton",
  "pouch",
  "pack",
  "orang",
  "bulan",
];

const normalizeUom = (value?: string): CreateExpensePayload["uom"] => {
  const normalized = (value || "").trim().toLowerCase();
  return ALLOWED_UOMS.includes(normalized as CreateExpensePayload["uom"])
    ? (normalized as CreateExpensePayload["uom"])
    : "pcs";
};

export const buildExpensePayload = (
  values: PengeluaranFormValues,
): CreateExpensePayload => ({
  date: values.tanggal ? values.tanggal.format("YYYY-MM-DD") : today,
  name: values.namaBarang || "Pengeluaran",
  category: CATEGORY_TO_API[values.kategori ?? ""] ?? "other",
  qty: Number(values.jumlah) || 1,
  uom: normalizeUom(values.satuan),
  unitPriceIdr: Number(values.hargaSatuan) || 0,
  supplierName: values.pemasok || undefined,
  paymentMethod: PAY_METHOD_TO_API[values.metodeBayar ?? ""] ?? "cash",
  payStatus: PAY_STATUS_TO_API[values.statusBayar ?? ""] ?? "paid",
  notes: values.catatan,
  inputMethod: "MANUAL",
});
