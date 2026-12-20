/* eslint-disable react-refresh/only-export-components */
import { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";
import { AuthLayout } from "@/app/layouts/AuthLayout";
import { RootLayout } from "@/app/layouts/RootLayout";
import { ProtectedRoute } from "@/app/router/ProtectedRoute";
import LandingPage from "@/pages/landing/LandingPage";
import { ROUTES } from "@/shared/constants/routes";

const TutorialPage = lazy(() => import("@/pages/tutorial/TutorialPage"));
const HardwarePage = lazy(() => import("@/pages/hardware/HardwarePage"));
const KontakPage = lazy(() => import("@/pages/kontak/KontakPage"));
const BlogPage = lazy(() => import("@/pages/blog/BlogPage"));
const BlogDetailPage = lazy(() => import("@/pages/blog/BlogDetailPage"));
const BantuanPage = lazy(() => import("@/pages/bantuan/BantuanPage"));
const POSPage = lazy(() => import("@/pages/layanan/POSPage"));
const InventarisPage = lazy(() => import("@/pages/layanan/InventarisPage"));
const PrivacyPage = lazy(() => import("@/pages/legal/PrivacyPage"));
const TermsPage = lazy(() => import("@/pages/legal/TermsPage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));

const LoginPage = lazy(() => import("@/pages/auth/LoginPage"));
const RegisterPage = lazy(() => import("@/pages/auth/RegisterPage"));
const ForgotPasswordPage = lazy(
  () => import("@/pages/auth/ForgotPasswordPage")
);
const ResetPasswordPage = lazy(
  () => import("@/pages/auth/ResetPasswordPage")
);
const DashboardPage = lazy(() => import("@/pages/dashboard/DashboardPage"));
const MasterDataIndexPage = lazy(
  () => import("@/pages/master-data/MasterDataIndexPage")
);
const MasterProdukPage = lazy(
  () => import("@/pages/master-data/MasterProdukPage")
);
const MasterInventoryPage = lazy(
  () => import("@/pages/master-data/MasterInventoryPage")
);
const MasterBahanBakuPage = lazy(
  () => import("@/pages/master-data/MasterBahanBakuPage")
);
const MasterSuppliersPage = lazy(
  () => import("@/pages/master-data/MasterSuppliersPage")
);
const MasterWarehousesPage = lazy(
  () => import("@/pages/master-data/MasterWarehousesPage")
);
const BillingPage = lazy(() => import("@/pages/billing/BillingPage"));
const ManajemenPersediaanPage = lazy(
  () => import("@/pages/inventory/ManajemenPersediaanPage")
);
const PengeluaranPage = lazy(() => import("@/pages/pengeluaran/PengeluaranPage"));
const KaryawanPage = lazy(() => import("@/pages/karyawan/KaryawanPage"));
const LaporanTransaksiPage = lazy(
  () => import("@/pages/reports/LaporanTransaksiPage")
);
const LaporanStokPage = lazy(() => import("@/pages/reports/LaporanStokPage"));
const ProfilePage = lazy(() => import("@/pages/profile/ProfilePage"));
const ChatAIPage = lazy(() => import("@/pages/chat-ai/ChatAIPage"));
const PusatBantuanPage = lazy(
  () => import("@/pages/help-center/PusatBantuanPage")
);

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: ROUTES.LANDING, element: <LandingPage /> },
      { path: ROUTES.TUTORIAL, element: <TutorialPage /> },
      { path: ROUTES.VIDEO, element: <TutorialPage /> },
      { path: ROUTES.HARDWARE, element: <HardwarePage /> },
      { path: ROUTES.KONTAK, element: <KontakPage /> },
      { path: ROUTES.BLOG, element: <BlogPage /> },
      { path: ROUTES.BLOG_DETAIL, element: <BlogDetailPage /> },
      { path: ROUTES.BANTUAN, element: <BantuanPage /> },
      { path: ROUTES.POS, element: <POSPage /> },
      { path: ROUTES.INVENTARIS, element: <InventarisPage /> },
      { path: ROUTES.PRIVACY, element: <PrivacyPage /> },
      { path: ROUTES.TERMS, element: <TermsPage /> },

      {
        element: <AuthLayout />,
        children: [
          { path: ROUTES.AUTH.LOGIN, element: <LoginPage /> },
          { path: ROUTES.AUTH.REGISTER, element: <RegisterPage /> },
          { path: ROUTES.AUTH.FORGOT_PASSWORD, element: <ForgotPasswordPage /> },
          { path: ROUTES.AUTH.RESET_PASSWORD, element: <ResetPasswordPage /> },
        ],
      },
      {
        element: <ProtectedRoute />,
        children: [
          { path: ROUTES.DASHBOARD.HOME, element: <DashboardPage /> },
          {
            path: ROUTES.DASHBOARD.MASTER_DATA.INDEX,
            element: <MasterDataIndexPage />,
          },
          {
            path: ROUTES.DASHBOARD.MASTER_DATA.PRODUK,
            element: <MasterProdukPage />,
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
          { path: ROUTES.DASHBOARD.BILLING, element: <BillingPage /> },
          {
            path: ROUTES.DASHBOARD.PERSEDIAAN,
            element: <ManajemenPersediaanPage />,
          },
          { path: ROUTES.DASHBOARD.PENGELUARAN, element: <PengeluaranPage /> },
          { path: ROUTES.DASHBOARD.KARYAWAN, element: <KaryawanPage /> },
          {
            path: ROUTES.DASHBOARD.LAPORAN_TRANSAKSI,
            element: <LaporanTransaksiPage />,
          },
          { path: ROUTES.DASHBOARD.LAPORAN_STOK, element: <LaporanStokPage /> },
          { path: ROUTES.DASHBOARD.PROFILE, element: <ProfilePage /> },
          { path: ROUTES.DASHBOARD.CHAT_AI, element: <ChatAIPage /> },
          { path: ROUTES.DASHBOARD.PUSAT_BANTUAN, element: <PusatBantuanPage /> },
        ],
      },
      { path: ROUTES.NOT_FOUND, element: <NotFoundPage /> },
    ],
  },
]);
