import {
  Package,
  TrendingDown,
  BarChart3,
  AlertTriangle,
  RefreshCw,
  ClipboardList,
} from "lucide-react";

export const FEATURES = [
  {
    icon: RefreshCw,
    title: "Auto Stock Deduction",
    desc: "Stok bahan terpotong presisi per resep setiap kali menu terjual di kasir — real-time, tanpa input manual.",
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  {
    icon: AlertTriangle,
    title: "Re-Order Point (ROP) & JIT",
    desc: "Sistem menghitung batas kritis stok dan memberi peringatan pemesanan ulang otomatis sebelum kehabisan.",
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  {
    icon: ClipboardList,
    title: "Resep HPP (Bill of Materials)",
    desc: "Hubungkan menu ke bahan bakunya. Setiap porsi yang terjual memotong stok sesuai formulasi resep Anda.",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    icon: BarChart3,
    title: "Stock Opname Digital",
    desc: "Rekonsiliasi stok fisik vs sistem dengan mudah. Temukan selisih dan lakukan penyesuaian dalam satu klik.",
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
  },
  {
    icon: TrendingDown,
    title: "Waste & Fraud Control",
    desc: "Catat bahan kadaluwarsa, rusak, dan selisih mencurigakan. Deteksi dini potensi kebocoran stok.",
    iconBg: "bg-rose-50",
    iconColor: "text-rose-600",
  },
  {
    icon: Package,
    title: "Multi-Supplier & Kategori",
    desc: "Kelola supplier berbeda per kategori bahan. Lacak harga beli, stok masuk, dan riwayat pengadaan.",
    iconBg: "bg-teal-50",
    iconColor: "text-teal-600",
  },
];

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Daftarkan Bahan Baku & Resep",
    desc: "Input bahan baku beserta satuan (gram, ml, pcs). Buat resep tiap menu dengan proporsi bahan yang presisi.",
  },
  {
    step: "02",
    title: "Transaksi di Kasir, Stok Otomatis Berkurang",
    desc: "Setiap menu yang terjual di POS langsung memotong stok bahan sesuai resep secara real-time.",
  },
  {
    step: "03",
    title: "Pantau & Terima Notifikasi Stok Kritis",
    desc: "Dashboard menampilkan level stok semua bahan. Saat menyentuh ROP, sistem kirim alert dan rekomendasi order.",
  },
];

export const METRICS = [
  { value: "30%", label: "Pengurangan Food Waste", color: "text-emerald-600" },
  { value: "98%", label: "Akurasi Stok Real-Time", color: "text-[#84C163]" },
  { value: "< 0%", label: "Selisih Stok Opname", color: "text-blue-600" },
  { value: "2x", label: "Lebih Cepat dari Manual", color: "text-purple-600" },
];

export const TESTIMONIALS = [
  {
    name: "Dewi Puspita",
    role: "Owner Kafe Susu, Bandung",
    quote:
      "Sebelum pakai TERATUR, kami sering kehabisan susu di tengah rush hour. Sekarang dengan ROP alert, tidak pernah lagi kejadian seperti itu.",
    rating: 5,
  },
  {
    name: "Hendra Gunawan",
    role: "F&B Manager, 5 Cabang",
    quote:
      "Auto Stock Deduction benar-benar game changer. Tim kami tidak perlu lagi input stok manual setelah setiap transaksi.",
    rating: 5,
  },
];
