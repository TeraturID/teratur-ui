import {
  Database,
  Package,
  Boxes,
  Truck,
  Warehouse,
  type LucideIcon,
} from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";

export interface MasterDataMenuItem {
  key: string;
  title: string;
  link: string;
  Icon: LucideIcon;
  description: string;
  primary: string;
  light: string;
  styles: {
    iconBg: string;
    badge: string;
    border: string;
    shadow: string;
  };
}

export const masterDataMenuItems: MasterDataMenuItem[] = [
  {
    key: "bahan_baku",
    title: "Master Bahan Baku",
    link: ROUTES.DASHBOARD.MASTER_DATA.BAHAN_BAKU,
    Icon: Database,
    description: "Kelola data bahan mentah, harga beli satuan, dan batas stok minimal.",
    primary: "#0066FF",
    light: "#0052CC",
    styles: {
      iconBg: "bg-gradient-to-br from-[#0066FF] to-[#0052CC]",
      badge:
        "bg-[#0066FF]/10 text-[#0066FF] group-hover:bg-[#0066FF] group-hover:text-white",
      border: "border-[#0066FF]/20 group-hover:border-[#0066FF]",
      shadow:
        "shadow-md shadow-[#0066FF]/5 group-hover:shadow-xl group-hover:shadow-[#0066FF]/15",
    },
  },
  {
    key: "produk",
    title: "Master Produk & Resep",
    link: ROUTES.DASHBOARD.MASTER_DATA.PRODUK,
    Icon: Package,
    description: "Kelola resep menu, penetapan harga jual, kalkulasi HPP & margin laba.",
    primary: "#48C92B",
    light: "#1D7F0E",
    styles: {
      iconBg: "bg-gradient-to-br from-[#48C92B] to-[#1D7F0E]",
      badge:
        "bg-[#48C92B]/10 text-[#1D7F0E] group-hover:bg-[#48C92B] group-hover:text-[#0A0A0A]",
      border: "border-[#48C92B]/20 group-hover:border-[#48C92B]",
      shadow:
        "shadow-md shadow-[#48C92B]/5 group-hover:shadow-xl group-hover:shadow-[#48C92B]/15",
    },
  },
  {
    key: "inventory",
    title: "Master Persediaan (Stock)",
    link: ROUTES.DASHBOARD.MASTER_DATA.INVENTORY,
    Icon: Boxes,
    description:
      "Pantau stok fisik on-hand, posisi persediaan, dan riwayat mutasi barang.",
    primary: "#0052CC",
    light: "#0066FF",
    styles: {
      iconBg: "bg-gradient-to-br from-[#0052CC] to-[#0066FF]",
      badge:
        "bg-[#0052CC]/10 text-[#0052CC] group-hover:bg-[#0052CC] group-hover:text-white",
      border: "border-[#0052CC]/20 group-hover:border-[#0052CC]",
      shadow:
        "shadow-md shadow-[#0052CC]/5 group-hover:shadow-xl group-hover:shadow-[#0052CC]/15",
    },
  },
  {
    key: "suppliers",
    title: "Master Supplier / Vendor",
    link: ROUTES.DASHBOARD.MASTER_DATA.SUPPLIERS,
    Icon: Truck,
    description:
      "Kelola data vendor pemasok bahan, kontak PIC pemesanan, dan lead time kirim.",
    primary: "#F59E0B",
    light: "#FBBF24",
    styles: {
      iconBg: "bg-gradient-to-br from-[#F59E0B] to-[#FBBF24]",
      badge:
        "bg-[#F59E0B]/10 text-[#92400E] group-hover:bg-[#F59E0B] group-hover:text-[#0A0A0A]",
      border: "border-[#F59E0B]/20 group-hover:border-[#F59E0B]",
      shadow:
        "shadow-md shadow-[#F59E0B]/5 group-hover:shadow-xl group-hover:shadow-[#F59E0B]/15",
    },
  },
  {
    key: "warehouses",
    title: "Master Gudang & Storage",
    link: ROUTES.DASHBOARD.MASTER_DATA.WAREHOUSES,
    Icon: Warehouse,
    description:
      "Kelola titik lokasi penyimpanan, monitor suhu chiller, dan kapasitas simpan.",
    primary: "#1D7F0E",
    light: "#48C92B",
    styles: {
      iconBg: "bg-gradient-to-br from-[#1D7F0E] to-[#48C92B]",
      badge:
        "bg-[#1D7F0E]/10 text-[#1D7F0E] group-hover:bg-[#1D7F0E] group-hover:text-white",
      border: "border-[#1D7F0E]/20 group-hover:border-[#1D7F0E]",
      shadow:
        "shadow-md shadow-[#1D7F0E]/5 group-hover:shadow-xl group-hover:shadow-[#1D7F0E]/15",
    },
  },
];
