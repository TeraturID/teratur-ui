import {
  Layers,
  Zap,
  ShieldCheck,
  MonitorCheck,
} from "lucide-react";

export const STEP_GUIDES = [
  {
    step: "01",
    title: "Buat Akun & Profil Outlet",
    desc: "Daftar gratis dalam 2 menit. Konfigurasikan jam operasional, nama outlet F&B, dan nomor meja Anda.",
    highlight: "Setup 2 Menit",
  },
  {
    step: "02",
    title: "Atur Bahan Baku & Resep Menu (HPP)",
    desc: "Masukkan bahan baku per gram/ml, tentukan harga beli, dan susun komposisi resep untuk kalkulasi HPP otomatis.",
    highlight: "Presisi Per Gram",
  },
  {
    step: "03",
    title: "Koneksikan Perangkat Kasir (POS)",
    desc: "Sambungkan printer struk Bluetooth/USB dan scanner barcode dengan mudah tanpa instalasi rumit.",
    highlight: "Plug & Play",
  },
  {
    step: "04",
    title: "Mulai Transaksi & Pantau Real-Time",
    desc: "Layani pesanan pelanggan. Stok otomatis terpotong per gram dan laporan laba rugi tersaji secara real-time.",
    highlight: "Laporan Otomatis",
  },
];

export const TUTORIAL_MODULES = [
  {
    title: "Manajemen Resep & Margin HPP",
    desc: "Pelajari cara menyusun Bill of Materials (BOM) agar profit setiap menu terpantau presisi setiap saat.",
    icon: Layers,
  },
  {
    title: "Sistem Peringatan Stok Minimum (JIT)",
    desc: "Cegah kehabisan bahan baku dengan sistem peringatan otomatis dan rekomendasi PO ke supplier.",
    icon: Zap,
  },
  {
    title: "Multi-Role & Pembagian Akses Staf",
    desc: "Atur hak akses kasir, barista, kepala gudang, hingga manajer outlet dengan keamanan penuh.",
    icon: ShieldCheck,
  },
  {
    title: "Laporan Keuangan & Analisis Penjualan",
    desc: "Eksport laporan omzet kotor, total HPP, food waste, dan margin laba bersih dalam format Excel atau PDF.",
    icon: MonitorCheck,
  },
];

