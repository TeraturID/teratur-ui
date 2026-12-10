export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  author: string;
  authorRole: string;
  readTime: string;
  snippet: string;
  image: string;
  content: string[];
  tags: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "hitung-rop-bahan-baku",
    title: "Cara Menghitung Re-Order Point (ROP) Bahan Baku Agar Stok Tidak Pernah Habis",
    category: "Manajemen Stok",
    date: "28 Juli 2026",
    author: "Tim Edukasi TERATUR",
    authorRole: "Spesialis Manajemen Persediaan",
    readTime: "5 menit baca",
    snippet: "Pelajari rumus sederhana ROP beserta contoh praktis perhitungan stok susu UHT & biji kopi harian untuk coffee shop skala menengah.",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80",
    tags: ["ROP", "Stok Barang", "Coffee Shop", "Bahan Baku"],
    content: [
      "Salah satu tantangan terbesar pemilik usaha F&B (Food and Beverage) adalah mengelola ketersediaan stok bahan baku. Pernahkah outlet Anda kehabisan stok susu UHT atau biji kopi di saat jam sibuk pelanggan? Kondisi ini tentu sangat merugikan bisnis Anda, baik dari sisi pendapatan yang hilang maupun kepuasan pelanggan.",
      "Untuk menghindari hal tersebut, Anda perlu menerapkan metode Re-Order Point (ROP). ROP adalah batas minimum persediaan stok di mana Anda harus segera memesan ulang barang ke supplier sebelum stok benar-benar habis.",
      "### Rumus Dasar Re-Order Point (ROP)",
      "Rumus sederhana menghitung ROP adalah:",
      "**ROP = (Rata-rata Pemakaian Harian × Lead Time Supplier) + Safety Stock**",
      "Mari kita bedah masing-masing variabel tersebut:",
      "1. **Rata-rata Pemakaian Harian**: Jumlah rata-rata bahan baku yang terpakai dalam satu hari. Misal, coffee shop Anda menghabiskan 10 karton susu UHT per hari.\n2. **Lead Time Supplier**: Jumlah hari yang dibutuhkan supplier dari saat Anda memesan barang hingga barang tiba di toko. Jika supplier butuh 2 hari, maka Lead Time = 2 hari.\n3. **Safety Stock (Stok Pengaman)**: Stok tambahan untuk mengantisipasi lonjakan pembeli mendadak atau keterlambatan pengiriman supplier.",
      "### Contoh Studi Kasus: Kedai Kopi Susu Teratur",
      "Misalkan Kedai Kopi Susu Teratur membutuhkan rata-rata 10 karton Susu UHT per hari. Supplier pengirim butuh waktu 2 hari pengiriman (Lead Time). Pemilik toko menetapkan Safety Stock sebanyak 5 karton.",
      "Perhitungannya adalah:\n• Pemakaian Harian = 10 Karton\n• Lead Time = 2 Hari\n• Safety Stock = 5 Karton\n• **ROP = (10 × 2) + 5 = 25 Karton**",
      "Artinya, ketika sisa stok Susu UHT di gudang Anda menyentuh **25 Karton**, sistem harus otomatis mengirimkan alert notifikasi ke manajer kasir untuk membuat Purchase Order (PO) ke supplier.",
      "### Otomatisasi ROP dengan TERATUR POS",
      "Melakukan perhitungan ini secara manual setiap hari sangat menguras waktu. Di aplikasi **TERATUR ID**, Anda cukup mendaftarkan angka ROP sekali di menu Master Inventaris. Setiap kali terjadi transaksi kasir, sistem resep TERATUR akan otomatis memotong bahan baku dan memberikan alert berwarna merah ketika stok menyentuh angka ROP.",
      "Dengan otomatisasi ROP, Anda tidak perlu khawatir lagi kehabisan bahan baku populer saat pelanggan ramai berkunjung!"
    ]
  },
  {
    id: "strategi-margin-keuntungan-coffee-shop",
    title: "5 Strategi Menaikkan Margin Keuntungan Coffee Shop Tanpa Membebani Pelanggan",
    category: "Strategi Bisnis",
    date: "22 Juli 2026",
    author: "Siti Rahma",
    authorRole: "F&B Business Consultant",
    readTime: "7 menit baca",
    snippet: "Mengatur bundling menu favorit, kontrol waste bahan baku harian, dan optimasi jam sibuk kasir dengan sistem POS terintegrasi.",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80",
    tags: ["Margin Profit", "Bundling Menu", "Strategi Harga", "F&B Management"],
    content: [
      "Menaikkan harga jual produk seringkali menjadi opsi menakutkan bagi pemilik usaha F&B karena berisiko kehilangan pelanggan setia. Namun, ada berbagai cara cerdas untuk mendongkrak profit margin tanpa harus menaikkan harga menu secara drastis.",
      "Berikut adalah 5 strategi teruji yang dapat Anda terapkan langsung pada coffee shop atau restoran Anda:",
      "### 1. Buat Paket Combo / Menu Bundling",
      "Pelanggan cenderung menyukai penawaran paket hemat. Cobalah menggabungkan menu dengan profit margin tinggi (seperti Es Kopi Susu) dengan pastry/croissant. Meski Anda memberikan sedikit diskon bundel, nilai transaksi total (Average Order Value) per pelanggan akan meningkat signifikan.",
      "### 2. Tekan Waste & Spillage Bahan Baku",
      "Sisa bahan yang terbuang karena tanggal kadaluarsa atau kesalahan racik barista adalah 'kebocoran silent' yang sering diabaikan. Lakukan catat log waste harian melalui fitur pencatatan pengeluaran & waste di sistem POS.",
      "### 3. Terapkan Resep Standar (Standard Recipe)",
      "Pastikan setiap barista menggunakan takaran syrup, milk, dan espresso shot yang konsisten. Variasi takaran 5ml pada setiap cup kopi dapat akumulatif menjadi kerugian puluhan karton susu setiap bulannya.",
      "### 4. Analisis Menu Terlaris vs Menu Margin Tinggi",
      "Gunakan matriks Menu Engineering untuk mengelompokkan menu Anda. Posisikan menu yang paling menguntungkan di posisi teratas antarmuka layar kasir & buku menu cetak Anda.",
      "### 5. Efisiensi Jam Operasional Kasir",
      "Gunakan laporan transaksi per jam di dashboard TERATUR untuk melihat grafik puncak penjualan (peak hours). Sesuaikan jumlah staf kasir yang bertugas sesuai kesibukan transaksi."
    ]
  },
  {
    id: "pos-offline-first-teknologi",
    title: "Offline-First POS: Mengapa Internet Mati Tidak Boleh Menghentikan Transaksi Kasir Anda",
    category: "Teknologi Kasir",
    date: "15 Juli 2026",
    author: "Irwan Wijaya",
    authorRole: "Senior Software Architect TERATUR",
    readTime: "4 menit baca",
    snippet: "Ulasan teknis bagaimana fitur sinkronisasi otomatis TERATUR memastikan antrean tetap berjalan lancar meski koneksi Wi-Fi terputus.",
    image: "https://images.unsplash.com/photo-1556742049-0a67daf4005a?auto=format&fit=crop&w=1200&q=80",
    tags: ["Offline Mode", "Cloud POS", "Teknologi Kasir", "Keamanan Data"],
    content: [
      "Koneksi internet mati di tengah-tengah antrean kasir yang mengular adalah mimpi buruk setiap pemilik toko. Jika sistem kasir berbasis web biasa (cloud-only) kehilangan jaringan, seluruh transaksi dapat terhenti total.",
      "Inilah alasan mengapa TERATUR merancang arsitektur aplikasi berbasis **Offline-First**.",
      "### Bagaimana Cara Kerja Offline-First?",
      "Dalam arsitektur Offline-First, semua data menu, harga, dan database lokal tersimpan secara aman di dalam penyimpanan perangkat tablet kasir Anda (IndexedDB / LocalStorage tersandi).",
      "Saat transaksi terjadi tanpa koneksi internet:\n1. Kasir tetap dapat memasukkan item menu & memilih metode bayar tunai/struk.\n2. Printer thermal tetap mencetak struk secara lokal via Bluetooth / kabel USB.\n3. Transaksi ditandai sebagai 'Pending Sync' di penyimpanan lokal.",
      "Begitu koneksi internet Wi-Fi atau cellular kembali menyala, latar belakang sistem TERATUR akan melakukan sinkronisasi otomatis ke cloud server tanpa mengganggu aktivitas kasir."
    ]
  },
  {
    id: "panduan-audit-stok-opname",
    title: "Panduan Lengkap Audit Stok (Stock Opname) Bulanan Tanpa Harus Tutup Toko",
    category: "Operasional",
    date: "10 Juli 2026",
    author: "Tim Edukasi TERATUR",
    authorRole: "Spesialis Operasional Retail",
    readTime: "6 menit baca",
    snippet: "Langkah demi langkah melakukan pembacaan selisih stok secara digital langsung dari tablet POS saat jam operasional toko.",
    image: "https://images.unsplash.com/photo-1586880244406-556ebe35f282?auto=format&fit=crop&w=1200&q=80",
    tags: ["Stock Opname", "Audit Gudang", "Inventory", "Operasional"],
    content: [
      "Stock Opname adalah proses mencocokkan jumlah fisik bahan baku/barang di gudang dengan catatan di sistem. Kebanyakan toko harus meliburkan operasional atau melakukan lembur hingga malam untuk menyelesaikan audit ini.",
      "Padahal dengan fitur pembacaan stok bertahap (Partial Stock Opname) di TERATUR, Anda dapat melakukan audit per kategori barang setiap minggu tanpa perlu menutup toko sama sekali."
    ]
  }
];
