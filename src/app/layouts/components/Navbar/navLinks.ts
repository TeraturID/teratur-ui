import { ROUTES } from "@/shared/constants/routes";

export interface NavLinkItem {
  label: string;
  to: string;
  description?: string;
  live?: boolean;
}

export interface NavCategory {
  label: string;
  items: NavLinkItem[];
}

export interface NavGroup {
  label: string;
  summary: string;
  categories: NavCategory[];
}

export type NavEntry =
  | { kind: "group"; group: NavGroup }
  | { kind: "link"; label: string; to: string };

const PRODUK_GROUP: NavGroup = {
  label: "Produk",
  summary: "Satu sistem untuk transaksi, stok bahan, dan perangkat kasir bisnis Anda.",
  categories: [
    {
      label: "Operasional",
      items: [
        {
          label: "Point of Sale",
          to: ROUTES.POS,
          description: "Kasir cepat untuk transaksi harian.",
        },
        {
          label: "Smart Inventory",
          to: ROUTES.INVENTARIS,
          description: "Stok bahan dan produk otomatis.",
        },
      ],
    },
    {
      label: "Perangkat",
      items: [
        {
          label: "Hardware POS",
          to: ROUTES.HARDWARE,
          description: "Perangkat kasir yang siap pakai.",
        },
      ],
    },
  ],
};

const FITUR_GROUP: NavGroup = {
  label: "Fitur",
  summary: "Otomatisasi resep, stok, dan laporan agar keputusan bisnis lebih cepat.",
  categories: [
    {
      label: "Manajemen & Stok",
      items: [
        {
          label: "Master Bahan & HPP",
          to: "/#master",
          description: "Kelola bahan baku dan resep.",
        },
        {
          label: "Alur Stok Otomatis",
          to: "/#inventory",
          description: "Auto stock deduction dan JIT.",
        },
      ],
    },
    {
      label: "Laporan & Simulasi",
      items: [
        {
          label: "Laporan Keuangan",
          to: "/#laporan",
          description: "Laba rugi dan arus kas real-time.",
        },
        {
          label: "Simulasi Kasir",
          to: "/#simulasi",
          description: "Coba langsung tanpa daftar.",
          live: true,
        },
      ],
    },
  ],
};

const SUMBER_DAYA_GROUP: NavGroup = {
  label: "Sumber Daya",
  summary: "Panduan operasional, wawasan bisnis, dan tim siap membantu Anda.",
  categories: [
    {
      label: "Belajar & Wawasan",
      items: [
        {
          label: "Tutorial",
          to: ROUTES.TUTORIAL,
          description: "Panduan video cara pakai.",
        },
        {
          label: "Blog",
          to: ROUTES.BLOG,
          description: "Edukasi bisnis F&B.",
        },
      ],
    },
    {
      label: "Dukungan",
      items: [
        {
          label: "Pusat Bantuan",
          to: ROUTES.BANTUAN,
          description: "FAQ dan pusat dukungan.",
        },
        {
          label: "Kontak",
          to: ROUTES.KONTAK,
          description: "Bicara dengan tim kami.",
        },
      ],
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
