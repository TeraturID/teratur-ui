/* eslint-disable react-refresh/only-export-components */
import { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";
import { AuthLayout } from "../layouts";
import {
  MasterProduk,
  MasterBahanBakuPage,
  MasterInventoryPage,
  MasterDataIndexPage,
} from "../pages/master-data";
import MasterPengeluaran from "../pages/pengeluaran";
import ProfilePage from "../pages/profile";
import LaporanStokPage from "../pages/reports/LaporanStokPage";
import LaporanTransaksiPage from "../pages/reports/LaporanTransaksiPage";
import ManajemenPersediaanPage from "../pages/inventory/ManajemenPersediaanPage";
import KaryawanPage from "../pages/karyawan/KaryawanPage";
import ChatAIPage from "../pages/chat-ai";
import PusatBantuanPage from "../pages/help-center";
import { ROUTES } from "./routes";

// Lazy loading pages
const LandingPage = lazy(() => import("../pages/landing/LandingPage"));
const TutorialPage = lazy(() => import("../pages/tutorial/TutorialPage"));
const HardwarePage = lazy(() => import("../pages/hardware/HardwarePage"));
const KontakPage = lazy(() => import("../pages/kontak/KontakPage"));
const BlogPage = lazy(() => import("../pages/blog/BlogPage"));
const BlogDetailPage = lazy(() => import("../pages/blog/BlogDetailPage"));
const BantuanPage = lazy(() => import("../pages/bantuan/BantuanPage"));
const POSPage = lazy(() => import("../pages/layanan/POSPage"));
const InventarisPage = lazy(() => import("../pages/layanan/InventarisPage"));
const PrivacyPage = lazy(() => import("../pages/legal/PrivacyPage"));
const TermsPage = lazy(() => import("../pages/legal/TermsPage"));
const NotFoundPage = lazy(() => import("../pages/NotFoundPage"));

const LoginPage = lazy(() => import("../pages/auth/LoginPage"));
const RegisterPage = lazy(() => import("../pages/auth/RegisterPage"));
const DashboardPage = lazy(() => import("../pages/dashboard/DashboardPage"));
const MasterSuppliersPage = lazy(() => import("../pages/master-data/suppliers"));
const MasterWarehousesPage = lazy(() => import("../pages/master-data/warehouses"));
const BillingPage = lazy(() => import("../pages/billing"));

export const router = createBrowserRouter([
  {
    path: ROUTES.LANDING,
    element: <LandingPage />,
  },
  {
    path: ROUTES.TUTORIAL,
    element: <TutorialPage />,
  },
  {
    path: ROUTES.VIDEO,
    element: <TutorialPage />,
  },
  {
    path: ROUTES.HARDWARE,
    element: <HardwarePage />,
  },
  {
    path: ROUTES.KONTAK,
    element: <KontakPage />,
  },
  {
    path: ROUTES.BLOG,
    element: <BlogPage />,
  },
  {
    path: ROUTES.BLOG_DETAIL,
    element: <BlogDetailPage />,
  },
  {
    path: ROUTES.BANTUAN,
    element: <BantuanPage />,
  },
  {
    path: ROUTES.POS,
    element: <POSPage />,
  },
  {
    path: ROUTES.INVENTARIS,
    element: <InventarisPage />,
  },
  {
    path: ROUTES.PRIVACY,
    element: <PrivacyPage />,
  },
  {
    path: ROUTES.TERMS,
    element: <TermsPage />,
  },

  {
    // Auth group — wrapped inside AuthLayout
    element: <AuthLayout />,
    children: [
      {
        path: ROUTES.AUTH.LOGIN,
        element: <LoginPage />,
      },
      {
        path: ROUTES.AUTH.REGISTER,
        element: <RegisterPage />,
      },
    ],
  },
  {
    path: ROUTES.DASHBOARD.HOME,
    element: <DashboardPage />,
  },

  // Halaman Index Master Data (Pemilihan Sub-Menu)
  {
    path: ROUTES.DASHBOARD.MASTER_DATA.INDEX,
    element: <MasterDataIndexPage />,
  },

  // Rute Sub-Menu Master Data
  {
    path: ROUTES.DASHBOARD.MASTER_DATA.PRODUK,
    element: <MasterProduk />,
  },
  {
    path: ROUTES.DASHBOARD.MASTER_DATA.INVENTORY,
    element: <MasterInventoryPage />,
  },
  {
    path: ROUTES.DASHBOARD.MASTER_DATA.BAHAN_BAKU,
    element: <MasterBahanBakuPage />,
  },
  {
    path: ROUTES.DASHBOARD.MASTER_DATA.SUPPLIERS,
    element: <MasterSuppliersPage />,
  },
  {
    path: ROUTES.DASHBOARD.MASTER_DATA.WAREHOUSES,
    element: <MasterWarehousesPage />,
  },
  {
    path: ROUTES.DASHBOARD.BILLING,
    element: <BillingPage />,
  },

  // Rute-rute Tambahan untuk Sidebar Navigation
  {
    path: ROUTES.DASHBOARD.PERSEDIAAN,
    element: <ManajemenPersediaanPage />,
  },
  {
    path: ROUTES.DASHBOARD.PENGELUARAN,
    element: <MasterPengeluaran />,
  },
  {
    path: ROUTES.DASHBOARD.KARYAWAN,
    element: <KaryawanPage />,
  },
  {
    path: ROUTES.DASHBOARD.LAPORAN_TRANSAKSI,
    element: <LaporanTransaksiPage />,
  },
  {
    path: ROUTES.DASHBOARD.LAPORAN_STOK,
    element: <LaporanStokPage />,
  },
  {
    path: ROUTES.DASHBOARD.PROFILE,
    element: <ProfilePage />,
  },
  {
    path: ROUTES.DASHBOARD.CHAT_AI,
    element: <ChatAIPage />,
  },
  {
    path: ROUTES.DASHBOARD.PUSAT_BANTUAN,
    element: <PusatBantuanPage />,
  },

  // Halaman 404 untuk rute yang tidak dikenal
  {
    path: ROUTES.NOT_FOUND,
    element: <NotFoundPage />,
  },
]);
