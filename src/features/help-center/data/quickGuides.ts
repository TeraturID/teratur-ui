import { ROUTES } from "@/shared/constants/routes";
import type { QuickGuide } from "@/features/help-center/types";

export const GUIDES: QuickGuide[] = [
  {
    id: "g-1",
    title: "Panduan Memulai Kasir POS",
    description: "Cara buka kasir harian, proses transaksi, dan cetak struk",
    duration: "3 Menit Read",
    iconColor: "bg-[#EBF3FF] text-[#0066FF]",
    route: ROUTES.DASHBOARD.TRANSACTIONS,
  },
  {
    id: "g-2",
    title: "Manajemen Stock Opname",
    description: "Langkah mudah rekonsiliasi selisih stok fisik vs sistem",
    duration: "4 Menit Read",
    iconColor: "bg-[#ECFAE9] text-[#1D7F0E]",
    route: ROUTES.DASHBOARD.PERSEDIAAN,
  },
  {
    id: "g-3",
    title: "Konfigurasi Menu & Resep (BOM)",
    description: "Cara menghubungkan menu produk ke bahan baku otomatis",
    duration: "5 Menit Read",
    iconColor: "bg-[#FFF7ED] text-[#EA580C]",
    route: ROUTES.DASHBOARD.MASTER_DATA.PRODUK,
  },
  {
    id: "g-4",
    title: "Optimasi Bisnis dengan AI Assistant",
    description: "Manfaatkan kecerdasan AI TERATUR untuk analisis omset",
    duration: "2 Menit Read",
    iconColor: "bg-[#EBF3FF] text-[#0066FF]",
    route: ROUTES.DASHBOARD.CHAT_AI,
  },
];
