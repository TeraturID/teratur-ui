import type { FAQItem } from "@/features/help-center/types";

export const FAQ_LIST: FAQItem[] = [
  {
    id: "faq-1",
    category: "Kasir & POS",
    question:
      "Bagaimana cara melakukan transaksi pembayaran dengan QRIS di kasir TERATUR?",
    answer:
      "Pada layar Kasir POS, pilih menu yang dipesan konsumen, lalu pada metode pembayaran pilih 'QRIS'. Sistem akan menampilkan kode QRIS dinamis. Minta konsumen melakukan scan via aplikasi m-banking atau e-wallet (GoPay, OVO, Dana, dll). Setelah pembayaran berhasil, klik 'Konfirmasi Lunas' untuk mencetak struk.",
  },
  {
    id: "faq-2",
    category: "Persediaan & Stok",
    question:
      "Apa fungsi fitur Re-Order Point (ROP) dan bagaimana perhitungannya?",
    answer:
      "Fitur Re-Order Point (ROP) berfungsi memberikan peringatan otomatis saat stok bahan baku mendekati batas kritis minimum. Rumus ROP TERATUR = Stok Minimum + (Rata-rata Pemakaian Harian x Lead Time Pengiriman Supplier). Ketika sisa stok menyentuh ROP, sistem akan memberi rekomendasi jumlah barang yang harus di-order ulang.",
  },
  {
    id: "faq-3",
    category: "Laporan & Omset",
    question:
      "Apakah laporan transaksi bisa diexport ke format Excel atau PDF?",
    answer:
      "Ya! Semua laporan mulai dari Laporan Transaksi Penjualan, Laporan Pengeluaran, Laporan Stok, hingga Rekap Kasir dapat diexport dengan mudah. Cukup klik tombol 'Export' di sudut kanan atas halaman laporan lalu pilih 'Export Excel (.xlsx)' atau 'Export PDF (.pdf)'.",
  },
  {
    id: "faq-4",
    category: "Persediaan & Stok",
    question:
      "Bagaimana cara mencatat bahan baku yang rusak atau kadaluwarsa (Waste)?",
    answer:
      "Buka menu Manajemen Persediaan -> pilih tab 'Waste & Barang Rusak' -> klik tombol 'Catat Waste / Rusak'. Masukkan nama barang, jumlah terbuang, alasan (Kadaluwarsa/Rusak), dan estimasi kerugian nominal. Sistem otomatis memotong stok dan mencatatnya ke pembukuan kerugian.",
  },
  {
    id: "faq-5",
    category: "Akun & Langganan",
    question:
      "Bagaimana cara mengubah profil outlet atau mengganti password akun?",
    answer:
      "Masuk ke menu Profil di sidebar kiri. Anda dapat mengubah nama outlet, alamat, nomor telepon usaha, serta mengganti password akun pada bagian 'Keamanan Akun'.",
  },
];
