export interface AudienceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  features: string[];
}

export const AUDIENCE_ITEMS: AudienceItem[] = [
  {
    id: "coffee-shop",
    title: "Coffee Shop",
    description:
      "Resep kopi susu, stok susu, dan shift barista tercatat otomatis di setiap transaksi. Rush hour tetap terkendali.",
    image:
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80",
    features: ["Resep & HPP", "Auto Stock Deduction", "Rekap shift kasir"],
  },
  {
    id: "restoran-cafe",
    title: "Restoran & Cafe",
    description:
      "Sambungkan dapur, gudang, dan kasir dalam satu alur kerja. Pantau food waste dan laba bersih setiap outlet.",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80",
    features: ["Multi-outlet", "Food waste control", "Laporan laba rugi"],
  },
  {
    id: "bakery-pastry",
    title: "Bakery & Pastry",
    description:
      "Bahan segar dengan takaran presisi. Ketahui pemakaian tepung, mentega, dan topping sebelum stok menipis.",
    image:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80",
    features: ["Resep HPP", "Re-Order Point", "Waste & spoilage"],
  },
  {
    id: "retail",
    title: "Retail & Minimarket",
    description:
      "Kelola produk, stok rak, dan pembayaran QRIS maupun tunai dengan pencatatan yang rapi dan mudah diaudit.",
    image:
      "https://images.unsplash.com/photo-1586880244406-556ebe35f282?auto=format&fit=crop&w=1200&q=80",
    features: ["QRIS & Multi-Payment", "Stock opname digital", "Multi-supplier"],
  },
];

export const AUDIENCE_STATS = [
  { value: "1.500+", label: "Outlet aktif" },
  { value: "30%", label: "Pengurangan Food Waste" },
  { value: "98%", label: "Akurasi Stok Real-Time" },
  { value: "2x", label: "Lebih Cepat dari Manual" },
];
