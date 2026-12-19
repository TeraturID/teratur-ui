import type {
  StockOpnameItem,
  TransferItem,
  WasteItem,
} from "@/features/inventori/types";

export const MOCK_TRANSFERS: TransferItem[] = [
  {
    id: "TRF-001",
    noTransfer: "TRF/20260802/01",
    waktu: "02 Agu 2026, 11:30 WIB",
    gudangAsal: "Gudang Utama (Central)",
    gudangTujuan: "Outlet Sudirman (Flagship)",
    namaBarang: "Biji Kopi Arabika Gayo",
    jumlah: 15,
    satuan: "kg",
    petugas: "Rian Hidayat",
    status: "Selesai",
  },
  {
    id: "TRF-002",
    noTransfer: "TRF/20260802/02",
    waktu: "02 Agu 2026, 14:10 WIB",
    gudangAsal: "Gudang Utama (Central)",
    gudangTujuan: "Outlet BSD Tangerang",
    namaBarang: "Paper Cup 12oz Eco",
    jumlah: 500,
    satuan: "pcs",
    petugas: "Rian Hidayat",
    status: "Dalam Pengiriman",
  },
];

export const MOCK_OPNAMES: StockOpnameItem[] = [
  {
    id: "SO-001",
    tanggal: "01 Agu 2026",
    kodeBarang: "BHN-002",
    namaBarang: "Susu UHT Full Cream (1L)",
    stokSistem: 12,
    stokFisik: 8,
    selisih: -4,
    satuan: "karton",
    keterangan: "Bocor pada dus kemasan luar",
    petugas: "Julian Firmansyah",
    status: "Disetujui",
  },
  {
    id: "SO-002",
    tanggal: "02 Agu 2026",
    kodeBarang: "BHN-003",
    namaBarang: "Sirup Karamel Monin (700ml)",
    stokSistem: 10,
    stokFisik: 12,
    selisih: 2,
    satuan: "botol",
    keterangan: "Barang bonus dari supplier belum dicatat",
    petugas: "Julian Firmansyah",
    status: "Pending Review",
  },
];

export const MOCK_WASTES: WasteItem[] = [
  {
    id: "WST-001",
    tanggal: "31 Jul 2026",
    namaBarang: "Croissant Ready-to-Bake",
    jumlah: 5,
    satuan: "pcs",
    alasan: "Kadaluwarsa",
    kerugianRp: 75000,
    petugas: "Siti Rahma",
  },
  {
    id: "WST-002",
    tanggal: "02 Agu 2026",
    namaBarang: "Sirup Vanilla 700ml",
    jumlah: 1,
    satuan: "botol",
    alasan: "Rusak / Pecah",
    kerugianRp: 145000,
    petugas: "Budi Santoso",
  },
];
