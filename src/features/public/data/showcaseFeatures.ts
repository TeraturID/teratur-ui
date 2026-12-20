import { ROUTES } from "@/shared/constants/routes";
import masterBahanHppImage from "@/shared/assets/images/showcase/showcase-master-bahan-hpp.webp";
import autoStockImage from "@/shared/assets/images/showcase/showcase-auto-stock.webp";
import wasteControlImage from "@/shared/assets/images/showcase/showcase-waste-control.webp";
import laporanKeuanganImage from "@/shared/assets/images/showcase/showcase-laporan-keuangan.webp";
import multiOutletImage from "@/shared/assets/images/showcase/showcase-multi-outlet.webp";

export interface ShowcaseFeature {
  id: string;
  title: string;
  description: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  link: {
    to: string;
    label: string;
  };
}

export const SHOWCASE_FEATURES: ShowcaseFeature[] = [
  {
    id: "master-bahan-hpp",
    title: "Master Bahan & HPP",
    description:
      "Susun resep per menu dan biarkan Teratur menghitung estimasi HPP serta margin laba dari harga jual. Pantau katalog aktif, kategori utama, dan menu yang siap dijual di kasir.",
    image: masterBahanHppImage,
    imageWidth: 1132,
    imageHeight: 673,
    imageAlt:
      "Tampilan halaman Master Produk & Resep HPP di aplikasi Teratur.Id",
    link: {
      to: ROUTES.INVENTARIS,
      label: "Pelajari manajemen inventaris",
    },
  },
  {
    id: "auto-stock-deduction",
    title: "Auto Stock Deduction",
    description:
      "Setiap transaksi kasir langsung mengurangi stok bahan sesuai resep. Pantau mutasi masuk dan keluar, sisa stok, status kritis, serta rekomendasi re-order dalam satu laporan.",
    image: autoStockImage,
    imageWidth: 1132,
    imageHeight: 670,
    imageAlt:
      "Tampilan Laporan & Analisis Stok dengan mutasi persediaan dan rekomendasi re-order di aplikasi Teratur.Id",
    link: {
      to: "/#simulasi",
      label: "Coba simulasi stok",
    },
  },
  {
    id: "waste-fraud-control",
    title: "Waste & Fraud Control",
    description:
      "Catat bahan kedaluwarsa atau rusak beserta jumlah dan estimasi kerugiannya. Riwayat waste dan selisih stok opname tersimpan per petugas, tanggal, dan alasan agar mudah diaudit.",
    image: wasteControlImage,
    imageWidth: 1132,
    imageHeight: 450,
    imageAlt:
      "Tampilan tab Waste & Barang Rusak dengan riwayat barang terbuang dan estimasi kerugian di aplikasi Teratur.Id",
    link: {
      to: "/#inventory",
      label: "Lihat alur kontrol stok",
    },
  },
  {
    id: "laporan-keuangan",
    title: "Laporan Keuangan",
    description:
      "Lihat omzet, HPP, laba bersih, dan margin dalam satu ringkasan. Grafik performa bulanan membantu membandingkan penjualan, biaya bahan, dan profit antarperiode.",
    image: laporanKeuanganImage,
    imageWidth: 1132,
    imageHeight: 705,
    imageAlt:
      "Tampilan ringkasan bisnis dan grafik performa keuangan di aplikasi Teratur.Id",
    link: {
      to: "/#laporan",
      label: "Pelajari laporan keuangan",
    },
  },
  {
    id: "multi-outlet",
    title: "Multi Outlet",
    description:
      "Kirim stok dari gudang utama ke outlet lain dan pantau status pengiriman sampai diterima. Setiap perpindahan tercatat lengkap dengan barang, jumlah, petugas, dan waktu transfer.",
    image: multiOutletImage,
    imageWidth: 1132,
    imageHeight: 530,
    imageAlt:
      "Tampilan transfer persediaan antar gudang dan outlet di aplikasi Teratur.Id",
    link: {
      to: "/#pricing",
      label: "Lihat paket Multi Outlet",
    },
  },
];
