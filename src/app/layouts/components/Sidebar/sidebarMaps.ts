import { ROUTES } from "@/shared/constants/routes";

export const menuKeyToRouteMap: Record<string, string> = {
  "dashboard-statistik": ROUTES.DASHBOARD.HOME,
  "master-data": ROUTES.DASHBOARD.MASTER_DATA.INDEX,
  persediaan: ROUTES.DASHBOARD.PERSEDIAAN,
  pengeluaran: ROUTES.DASHBOARD.PENGELUARAN,
  karyawan: ROUTES.DASHBOARD.KARYAWAN,
  "laporan-transaksi": ROUTES.DASHBOARD.LAPORAN_TRANSAKSI,
  "laporan-stok": ROUTES.DASHBOARD.LAPORAN_STOK,
  billing: ROUTES.DASHBOARD.BILLING,
  profile: ROUTES.DASHBOARD.PROFILE,
  "laporan-ai": ROUTES.DASHBOARD.CHAT_AI,
  "pusat-bantuan": ROUTES.DASHBOARD.PUSAT_BANTUAN,
};

export const routeToMenuKeyMap: Record<string, string> = {
  [ROUTES.DASHBOARD.HOME]: "dashboard-statistik",
  [ROUTES.DASHBOARD.MASTER_DATA.INDEX]: "master-data",
  [ROUTES.DASHBOARD.MASTER_DATA.PRODUK]: "master-data",
  [ROUTES.DASHBOARD.MASTER_DATA.BAHAN_BAKU]: "master-data",
  [ROUTES.DASHBOARD.MASTER_DATA.INVENTORY]: "master-data",
  [ROUTES.DASHBOARD.MASTER_DATA.SUPPLIERS]: "master-data",
  [ROUTES.DASHBOARD.MASTER_DATA.WAREHOUSES]: "master-data",
  [ROUTES.DASHBOARD.PERSEDIAAN]: "persediaan",
  [ROUTES.DASHBOARD.PENGELUARAN]: "pengeluaran",
  [ROUTES.DASHBOARD.KARYAWAN]: "karyawan",
  [ROUTES.DASHBOARD.LAPORAN_TRANSAKSI]: "laporan-transaksi",
  [ROUTES.DASHBOARD.LAPORAN_STOK]: "laporan-stok",
  [ROUTES.DASHBOARD.BILLING]: "billing",
  [ROUTES.DASHBOARD.PROFILE]: "profile",
  [ROUTES.DASHBOARD.CHAT_AI]: "laporan-ai",
  [ROUTES.DASHBOARD.PUSAT_BANTUAN]: "pusat-bantuan",
};
