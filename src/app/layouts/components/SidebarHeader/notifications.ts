export interface HeaderNotification {
  id: number;
  type: "stock" | "transaction" | "report" | "update";
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export const DEFAULT_NOTIFICATIONS: HeaderNotification[] = [
  {
    id: 1,
    type: "stock",
    title: "Stok Rendah",
    message: "5 produk mencapai batas minimum stok. Segera lakukan restok.",
    time: "2 menit lalu",
    read: false,
  },
  {
    id: 2,
    type: "stock",
    title: "Stok Rendah",
    message: "Kopi Arabica tersisa 3 kg, di bawah batas minimum (10 kg).",
    time: "15 menit lalu",
    read: false,
  },
  {
    id: 3,
    type: "transaction",
    title: "Transaksi Baru",
    message: "Transaksi #TRX-20240825-001 berhasil. Total Rp 245.000.",
    time: "5 menit lalu",
    read: false,
  },
  {
    id: 4,
    type: "transaction",
    title: "Transaksi Baru",
    message: "3 transaksi baru masuk dalam 1 jam terakhir.",
    time: "1 jam lalu",
    read: true,
  },
  {
    id: 5,
    type: "report",
    title: "Laporan Mingguan",
    message: "Laporan minggu ini siap. Penjualan naik 12% dari minggu lalu.",
    time: "1 hari lalu",
    read: false,
  },
  {
    id: 6,
    type: "update",
    title: "Pembaruan Sistem",
    message: "Teratur v2.4.0 tersedia. Fitur baru: Ekspor laporan ke PDF.",
    time: "3 hari lalu",
    read: true,
  },
];

export const NOTIFICATION_GROUPS = [
  {
    type: "stock",
    label: "Stok Rendah",
    color: "#F59E0B",
    bg: "#FFFBEB",
    border: "#FDE68A",
    dot: "#F59E0B",
    iconPath:
      "M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z",
  },
  {
    type: "transaction",
    label: "Transaksi Baru",
    color: "#337DBC",
    bg: "#EFF6FF",
    border: "#BFDBFE",
    dot: "#337DBC",
    iconPath:
      "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
  },
  {
    type: "report",
    label: "Laporan Mingguan",
    color: "#16A34A",
    bg: "#F0FDF4",
    border: "#BBF7D0",
    dot: "#16A34A",
    iconPath:
      "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
  },
  {
    type: "update",
    label: "Pembaruan Sistem",
    color: "#0891B2",
    bg: "#ECFEFF",
    border: "#A5F3FC",
    dot: "#0891B2",
    iconPath:
      "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
  },
] as const;
