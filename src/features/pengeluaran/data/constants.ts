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
  "Bahan Baku": { bg: "bg-[#EFF6FF]", text: "text-[#1E40AF]" },
  "Kemasan & Packaging": { bg: "bg-[#F0FDF4]", text: "text-[#166534]" },
  "Biaya Operasional": { bg: "bg-[#FEF3C7]", text: "text-[#92400E]" },
  "Gaji & Upah": { bg: "bg-[#F5F3FF]", text: "text-[#6D28D9]" },
  "Utilitas (Listrik/Air/Gas)": { bg: "bg-[#FFF7ED]", text: "text-[#C2410C]" },
  "Peralatan & Inventaris": { bg: "bg-[#F0F9FF]", text: "text-[#0369A1]" },
  "Transportasi & Logistik": { bg: "bg-[#FDF4FF]", text: "text-[#7E22CE]" },
  "Lain-lain": { bg: "bg-[#F8FAFC]", text: "text-[#475569]" },
};

export const rupiah = (val: number) => "Rp " + val.toLocaleString("id-ID");
