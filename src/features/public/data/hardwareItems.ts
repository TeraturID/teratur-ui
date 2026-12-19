import { Printer, Smartphone, QrCode, ShieldCheck } from "lucide-react";

export const HARDWARE_ITEMS = [
  {
    category: "Printer Struk Thermal",
    name: "Teratur Thermal Printer 80mm",
    desc: "Printer kasir kecepatan tinggi dengan konektivitas Bluetooth & USB/LAN. Otomatis pemotong kertas.",
    price: "Rp 1.250.000",
    icon: Printer,
    tag: "Terlaris",
    features: ["Auto-cutter 1.5 juta kali", "Cetak 250mm/detik", "Garansi 1 Tahun Teratur"],
  },
  {
    category: "Stand & Stand Tablet",
    name: "Ergonomic Metal Stand POS",
    desc: "Dudukan tablet berbahan aluminium heavy-duty dengan kemampuan rotasi 360° dan sistem penguncian anti-maling.",
    price: "Rp 650.000",
    icon: Smartphone,
    tag: "Populer",
    features: ["Bahan Aluminium Premium", "Putaran 360 derajat", "Kabel tersembunyi rapi"],
  },
  {
    category: "Barcode Scanner",
    name: "2D Wireless Barcode Scanner",
    desc: "Scanner nirkabel presisi tinggi sanggup membaca barcode 1D/2D dan QR Code layar HP pelanggan.",
    price: "Rp 850.000",
    icon: QrCode,
    tag: "Rekomendasi",
    features: ["Baterai tahan 24 jam", "Jangkauan hingga 50m", "Tahan jatuh dari 1.5m"],
  },
  {
    category: "Laci Kasir (Cash Drawer)",
    name: "Heavy-Duty Cash Drawer RJ11",
    desc: "Laci uang berbahan baja tebal yang otomatis terbuka saat cetak struk pembayaran tunai.",
    price: "Rp 750.000",
    icon: ShieldCheck,
    tag: "Standar Kasir",
    features: ["5 Slot Uang Kertas + 8 Koin", "Mekanisme Logam Kokoh", "Kunci Keamanan Dual-Key"],
  },
];
