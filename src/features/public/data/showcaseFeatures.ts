export interface ShowcaseFeature {
  id: string;
  layout: "layout-1" | "layout-2" | "layout-3";
  badge: string;
  outletCount: string;
  title: string;
  subtitle?: string;
  desc: string;
  highlight?: string;
  bullets: string[];
  image: string;
  secondaryImage?: string;
  bandBg: string;
}

export const SHOWCASE_FEATURES: ShowcaseFeature[] = [
  {
    id: "master-bahan-hpp",
    layout: "layout-1",
    badge: "Custom HPP Dengan Flexible ",
    outletCount: "",
    title: "Master Bahan & HPP",
    desc: "Kelola bahan baku mendalam sebagai acuan HPP/COGS resep menu untuk menjaga marjin profit bisnis Anda tetap sehat di setiap cabang.",
    bullets: [
      "Perhitungan HPP/COGS otomatis hingga ke satuan gramasi terkecil",
      "Notifikasi real-time saat harga beli supplier naik dan memengaruhi margin",
      "Konversi satuan beli ke satuan pakai resep (kg ke gram, liter ke ml)",
    ],
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=900&auto=format&fit=crop",
    bandBg: "bg-white",
  },
  {
    id: "auto-stock-deduction",
    layout: "layout-2",
    badge: "Online Real-Time Cloud & Offline Cachier",
    outletCount: "",
    title: "Auto Stock Deduction",
    desc: "Setiap kali menu terjual di kasir, stok bahan penyusun resep berkurang secara otomatis dan akurat per gram tanpa perlu rekap manual di akhir shift.",
    bullets: [
      "Pemotongan stok bahan baku & kemasan langsung saat transaksi kasir selesai",
      "Dukungan varian menu, modifier, serta paket bundling multi-resep",
      "Riwayat mutasi stok tercatat rapi per jam dan dapat diaudit kapan saja",
    ],
    image:
      "https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=900&auto=format&fit=crop",
    bandBg: "bg-slate-50/80 ",
  },
  {
    id: "waste-fraud-control",
    layout: "layout-3",
    badge: "Loss Control",
    outletCount: "",
    title: "Waste & Fraud Control",
    subtitle:
      "Catat bahan kedaluwarsa, rusak, selisih stock opname harian, dan deteksi dini indikasi fraud kasir dalam satu layar terpadu.",
    highlight:
      "Highlight: Deteksi otomatis selisih stok sistem vs fisik outlet dengan peringatan anomali langsung ke WhatsApp & dashboard owner.",
    desc: "Kontrol penuh atas kebocoran operasional dapur dan kasir sebelum menggerus profit bulanan.",
    bullets: [
      "Pencatatan waste & spoilage terstruktur",
      "Stock opname harian cepat via ponsel",
      "Audit log pembatalan transaksi kasir",
      "Laporan selisih varian bahan per shift",
    ],
    image:
      "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=1100&auto=format&fit=crop",
    bandBg: "bg-white",
  },
];