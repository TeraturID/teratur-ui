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
    primary: "#337DBC",
    light: "#4A9AD9",
    styles: {
      iconBg: "bg-gradient-to-br from-[#337DBC] to-[#4A9AD9]",
      badge:
        "bg-[#337DBC]/10 text-[#337DBC] group-hover:bg-[#337DBC] group-hover:text-white",
      border: "border-[#337DBC]/20 group-hover:border-[#337DBC]",
      shadow:
        "shadow-md shadow-[#337DBC]/5 group-hover:shadow-xl group-hover:shadow-[#337DBC]/15",
    },
  },
  {
    key: "produk",
    title: "Master Produk & Resep",
    link: ROUTES.DASHBOARD.MASTER_DATA.PRODUK,
    Icon: Package,
    description: "Kelola resep menu, penetapan harga jual, kalkulasi HPP & margin laba.",
    primary: "#84C163",
    light: "#97D06F",
    styles: {
      iconBg: "bg-gradient-to-br from-[#84C163] to-[#97D06F]",
      badge:
        "bg-[#84C163]/10 text-[#84C163] group-hover:bg-[#84C163] group-hover:text-white",
      border: "border-[#84C163]/20 group-hover:border-[#84C163]",
      shadow:
        "shadow-md shadow-[#84C163]/5 group-hover:shadow-xl group-hover:shadow-[#84C163]/15",
    },
  },
  {
    key: "inventory",
    title: "Master Persediaan (Stock)",
    link: ROUTES.DASHBOARD.MASTER_DATA.INVENTORY,
    Icon: Boxes,
    description:
      "Pantau stok fisik on-hand, posisi persediaan, dan riwayat mutasi barang.",
    primary: "#63B7B0",
    light: "#78C6C0",
    styles: {
      iconBg: "bg-gradient-to-br from-[#63B7B0] to-[#78C6C0]",
      badge:
        "bg-[#63B7B0]/10 text-[#63B7B0] group-hover:bg-[#63B7B0] group-hover:text-white",
      border: "border-[#63B7B0]/20 group-hover:border-[#63B7B0]",
      shadow:
        "shadow-md shadow-[#63B7B0]/5 group-hover:shadow-xl group-hover:shadow-[#63B7B0]/15",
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
        "bg-[#F59E0B]/10 text-[#F59E0B] group-hover:bg-[#F59E0B] group-hover:text-white",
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
    primary: "#8B5CF6",
    light: "#A78BFA",
    styles: {
      iconBg: "bg-gradient-to-br from-[#8B5CF6] to-[#A78BFA]",
      badge:
        "bg-[#84C163]/10 text-[#8B5CF6] group-hover:bg-[#8B5CF6] group-hover:text-white",
      border: "border-[#8B5CF6]/20 group-hover:border-[#8B5CF6]",
      shadow:
        "shadow-md shadow-[#8B5CF6]/5 group-hover:shadow-xl group-hover:shadow-[#8B5CF6]/15",
    },
  },
];
