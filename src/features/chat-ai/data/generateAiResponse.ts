export const generateAiResponse = (
  userText: string,
): { text: string; suggestions: string[] } => {
  const t = userText.toLowerCase();
  if (
    t.includes("stok") ||
    t.includes("reorder") ||
    t.includes("bahan") ||
    t.includes("kritis")
  ) {
    return {
      text: "⚠️ **Alert Restok Bahan Baku (Just-In-Time):**\n1. **Biji Kopi House Blend Arabica**: Sisa 1.8 kg (Batas Aman 5.0 kg). Estimasi habis dalam 1.5 hari. Disarankan pesan **10 kg** ke *CV Java Coffee Roasters*.\n2. **Fresh Milk Pasteurisasi**: Sisa 6 Liter (Laju pakai 14L/hari). Disarankan restock **20 Liter** hari ini.\n3. **Paper Cup 16oz**: Sisa 85 Pcs. Buat PO segera ke *Mitra Kemasan Utama*.\n\n💡 *Bahan sirup dan pastry masih dalam kondisi stok aman.*",
      suggestions: [
        "Lihat Menu Terlaris",
        "Efisiensi HPP",
        "Buat PO ke Supplier",
      ],
    };
  }
  if (
    t.includes("omset") ||
    t.includes("penjualan") ||
    t.includes("menu") ||
    t.includes("laris")
  ) {
    return {
      text: "📈 **Performa Penjualan & Menu Hari Ini:**\n• Total Omset: **Rp 1.485.000** (28 Transaksi)\n• Menu Paling Laris: **Caramel Macchiato** (14 cup) & **Es Kopi Susu Aren** (12 cup)\n• Metode Pembayaran: **QRIS (68%)** & **Tunai (32%)**\n• Gross Margin Rata-rata: **68.2%** (Sangat Sehat)\n\n💡 *Jam puncak pesanan kasir: 12:30 – 14:00 WIB.*",
      suggestions: [
        "Cek Stok Kritis",
        "Ide Promo Bundling",
        "Lihat Laporan Lengkap",
      ],
    };
  }
  if (
    t.includes("hpp") ||
    t.includes("efisien") ||
    t.includes("biaya") ||
    t.includes("operasional")
  ) {
    return {
      text: "💰 **Analisis HPP & Efisiensi Biaya Bulan Ini:**\n• HPP rata-rata semua produk: **31.8%** dari harga jual\n• Pos pengeluaran terbesar: Bahan Baku (58%), Packaging (18%), Utilitas (14%)\n• Potensi efisiensi: Negosiasi harga susu segar ke supplier alternatif → hemat **Rp 420.000/bulan**\n\n💡 *Review ulang resep minuman dengan HPP > 35% untuk menjaga margin tetap sehat.*",
      suggestions: [
        "Cek Stok Kritis",
        "Analisis Omset",
        "Scan Nota Pengeluaran",
      ],
    };
  }
  if (
    t.includes("promo") ||
    t.includes("bundle") ||
    t.includes("diskon") ||
    t.includes("bundling")
  ) {
    return {
      text: "🎁 **Rekomendasi Paket Bundling & Promo:**\n1. **Bundle Combo Semangat**: *Caramel Macchiato + Croissant Almond* seharga **Rp 48.000** (Hemat Rp 12.000, Margin tetap 62%).\n2. **Happy Hour 15:00–17:00**: Diskon 20% khusus member via WhatsApp broadcast.\n\n💡 *Potensi peningkatan AOV hingga +22% dengan strategi ini.*",
      suggestions: ["Lihat Menu Terlaris", "Analisis Omset", "Cek Stok Kritis"],
    };
  }
  if (
    t.includes("scan") ||
    t.includes("struk") ||
    t.includes("nota") ||
    t.includes("pengeluaran") ||
    t.includes("catat")
  ) {
    return {
      text: "📷 **Fitur Scan Struk AI — Siap Digunakan!**\n\nAnda bisa langsung **unggah foto nota/struk belanja** lewat tombol 📎 di kotak pesan di bawah, lalu AI akan:\n1. Mengekstrak data (nama toko, tanggal, item, harga, total)\n2. Menampilkan hasil untuk **Anda verifikasi terlebih dahulu**\n3. Menyimpan ke buku kas pengeluaran setelah konfirmasi\n\n💡 *Atau coba salah satu preset struk demo di bawah ini:*",
      suggestions: [
        "Upload Foto Struk Sekarang",
        "Lihat Contoh Struk Demo",
        "Cara Kerja AI OCR",
      ],
    };
  }
  return {
    text: "Saya telah memeriksa data integrasi POS kasir, HPP resep produk, dan master inventory. Semua sistem tersinkronisasi. Ada analisis data atau laporan spesifik yang ingin Anda tanyakan?\n\nAnda juga bisa **upload foto struk belanja** 📎 untuk mencatat pengeluaran secara otomatis.",
    suggestions: ["Analisis Omset", "Cek Stok Kritis", "Scan Nota Pengeluaran"],
  };
};
