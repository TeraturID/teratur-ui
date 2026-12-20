import dayjs from "dayjs";
import type { KategoriPengeluaran } from "@/features/pengeluaran/types";

export const today = dayjs().format("YYYY-MM-DD");
export const yesterday = dayjs().subtract(1, "day").format("YYYY-MM-DD");

export const KATEGORI_OPTIONS: KategoriPengeluaran[] = [
  "Bahan Baku",
  "Kemasan & Packaging",
  "Biaya Operasional",
  "Gaji & Upah",
  "Utilitas (Listrik/Air/Gas)",
  "Peralatan & Inventaris",
  "Transportasi & Logistik",
  "Lain-lain",
];

export const KATEGORI_COLORS: Record<
  KategoriPengeluaran,
  { bg: string; text: string }
> = {
  "Bahan Baku": { bg: "bg-[#EBF3FF]", text: "text-[#0052CC]" },
  "Kemasan & Packaging": { bg: "bg-[#ECFAE9]", text: "text-[#1D7F0E]" },
  "Biaya Operasional": { bg: "bg-[#FEF3C7]", text: "text-[#92400E]" },
  "Gaji & Upah": { bg: "bg-[#EBF3FF]", text: "text-[#0052CC]" },
  "Utilitas (Listrik/Air/Gas)": { bg: "bg-[#FFF7ED]", text: "text-[#C2410C]" },
  "Peralatan & Inventaris": { bg: "bg-[#EBF3FF]", text: "text-[#0052CC]" },
  "Transportasi & Logistik": { bg: "bg-[#EBF3FF]", text: "text-[#0052CC]" },
  "Lain-lain": { bg: "bg-[#F6F6F6]", text: "text-[#525252]" },
};

export const rupiah = (val: number) => "Rp " + val.toLocaleString("id-ID");
