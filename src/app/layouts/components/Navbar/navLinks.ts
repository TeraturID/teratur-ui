import {
  type LucideIcon,
  BarChart3,
  Boxes,
  Calculator,
  GraduationCap,
  HelpCircle,
  Layers,
  Mail,
  MonitorSmartphone,
  Newspaper,
  Printer,
  RefreshCw,
} from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";

export interface NavLinkItem {
  label: string;
  to: string;
  description?: string;
  icon?: LucideIcon;
  live?: boolean;
}

export interface NavGroup {
  label: string;
  items: NavLinkItem[];
}

export type NavEntry =
  | { kind: "group"; group: NavGroup }
  | { kind: "link"; label: string; to: string };

const PRODUK_GROUP: NavGroup = {
  label: "Produk",
  items: [
    {
      label: "Point of Sale",
      to: ROUTES.POS,
      description: "Kasir cepat untuk transaksi harian.",
      icon: MonitorSmartphone,
    },
    {
      label: "Smart Inventory",
      to: ROUTES.INVENTARIS,
      description: "Stok bahan dan produk otomatis.",
      icon: Boxes,
    },
    {
      label: "Hardware POS",
      to: ROUTES.HARDWARE,
      description: "Perangkat kasir yang siap pakai.",
      icon: Printer,
    },
  ],
};

const FITUR_GROUP: NavGroup = {
  label: "Fitur",
  items: [
    {
      label: "Master Bahan & HPP",
      to: "/#master",
      description: "Kelola bahan baku dan resep.",
      icon: Layers,
    },
    {
      label: "Alur Stok Otomatis",
      to: "/#inventory",
      description: "Auto stock deduction dan JIT.",
      icon: RefreshCw,
    },
    {
      label: "Laporan Keuangan",
      to: "/#laporan",
      description: "Laba rugi dan arus kas real-time.",
      icon: BarChart3,
    },
    {
      label: "Simulasi Kasir",
      to: "/#simulasi",
      description: "Coba langsung tanpa daftar.",
      icon: Calculator,
      live: true,
    },
  ],
};

const SUMBER_DAYA_GROUP: NavGroup = {
  label: "Sumber Daya",
  items: [
    {
      label: "Tutorial",
      to: ROUTES.TUTORIAL,
      description: "Panduan video cara pakai.",
      icon: GraduationCap,
    },
    {
      label: "Blog",
      to: ROUTES.BLOG,
      description: "Edukasi bisnis F&B.",
      icon: Newspaper,
    },
    {
      label: "Pusat Bantuan",
      to: ROUTES.BANTUAN,
      description: "FAQ dan pusat dukungan.",
      icon: HelpCircle,
    },
    {
      label: "Kontak",
      to: ROUTES.KONTAK,
      description: "Bicara dengan tim kami.",
      icon: Mail,
    },
  ],
};

export const NAV_ENTRIES: NavEntry[] = [
  { kind: "group", group: PRODUK_GROUP },
  { kind: "group", group: FITUR_GROUP },
  { kind: "link", label: "Harga", to: "/#pricing" },
  { kind: "group", group: SUMBER_DAYA_GROUP },
];

export const NAV_GROUPS: NavGroup[] = [
  PRODUK_GROUP,
  FITUR_GROUP,
  SUMBER_DAYA_GROUP,
];
