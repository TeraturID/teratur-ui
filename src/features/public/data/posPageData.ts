import {
  // Zap,
  Smartphone,
  ShieldCheck,
  CreditCard,
  Printer,
  BarChart3,
} from "lucide-react";

export const FEATURES = [
  {
    // icon: Zap,
    title: "Transaksi < 10 Detik",
    desc: "Proses order dan pembayaran lebih cepat dari sistem manual manapun.",
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  {
    icon: Smartphone,
    title: "Multi-Device Ready",
    desc: "Tablet Android, iPad, PC, atau laptop — semua bisa dijadikan kasir seketika.",
    iconBg: "bg-[#EBF3FF]",
    iconColor: "text-[#0066FF]",
  },
  {
    icon: ShieldCheck,
    title: "Shift & Role Kasir",
    desc: "Kontrol akses per staf, pencatatan shift harian, dan audit log lengkap.",
    iconBg: "bg-[#ECFAE9]",
    iconColor: "text-[#1D7F0E]",
  },
  {
    icon: CreditCard,
    title: "QRIS & Multi-Payment",
    desc: "Terima tunai, QRIS dinamis (GoPay, OVO, DANA), kartu debit/kredit, dan e-wallet.",
    iconBg: "bg-[#EBF3FF]",
    iconColor: "text-[#0052CC]",
  },
  {
    icon: Printer,
    title: "Cetak Struk Otomatis",
    desc: "Dukungan printer thermal Bluetooth / USB / LAN. Struk langsung tercetak usai transaksi.",
    iconBg: "bg-rose-50",
    iconColor: "text-rose-600",
  },
  {
    icon: BarChart3,
    title: "Rekap Shift Harian",
    desc: "Laporan penjualan, selisih kasir, dan ringkasan omset otomatis tiap tutup shift.",
    iconBg: "bg-[#EBF3FF]",
    iconColor: "text-[#0066FF]",
  },
];

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Buka Kasir & Mulai Shift",
    desc: "Staf login dengan PIN/akun, sistem mencatat waktu mulai shift secara otomatis.",
  },
  {
    step: "02",
    title: "Input Pesanan & Proses Pembayaran",
    desc: "Pilih menu, konfirmasi pesanan, lalu pilih metode bayar. QRIS QR code tampil otomatis.",
  },
  {
    step: "03",
    title: "Struk Tercetak, Stok Terpotong",
    desc: "Begitu konfirmasi lunas, struk langsung cetak dan stok bahan terpotong sesuai resep.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Rina Kusuma",
    role: "Owner Coffee Shop, Jakarta",
    quote:
      "Kasir TERATUR jauh lebih cepat dan simpel dibanding sistem lama kami. Cashier langsung bisa pakai tanpa training panjang.",
    rating: 5,
  },
  {
    name: "Bagas Wibowo",
    role: "Manager F&B Chain, Surabaya",
    quote:
      "Fitur QRIS-nya seamless banget. Pelanggan bayar, langsung konfirmasi, tidak pernah ada transaksi pending.",
    rating: 5,
  },
];
