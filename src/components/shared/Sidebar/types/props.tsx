import type { MenuProps } from "antd";
import {
  Archive,
  LayoutDashboard,
  ShoppingCart,
  FileText,
  BarChart3,
  UserRound,
  Bot,
  Info,
  Database,
  Users,
  CreditCard,
} from "lucide-react";

const items2: MenuProps["items"] = [
  // ===================== Dashboard =====================
  {
    type: "group",
    label: "DASHBOARD",
    children: [
      {
        key: "dashboard-statistik",
        label: "Dashboard",
        icon: <LayoutDashboard size={18} />,
      },
    ],
  },
  // ===================== GROUP: ADMINISTRASI =====================
  {
    type: "group",
    label: "ADMINISTRASI",
    children: [
      {
        key: "master-data",
        label: "Master Data",
        icon: <Database size={18} />,
      },
      {
        key: "persediaan",
        label: "Persediaan",
        icon: <Archive size={18} />,
      },
      {
        key: "pengeluaran",
        label: "Pengeluaran",
        icon: <ShoppingCart size={18} />,
      },
      {
        key: "karyawan",
        label: "Karyawan & Shift",
        icon: <Users size={18} />,
      },
    ],
  },
  // ===================== GROUP: LAPORAN =====================
  {
    type: "group",
    label: "LAPORAN",
    children: [
      {
        key: "laporan-transaksi",
        label: "Laporan Transaksi",
        icon: <FileText size={18} />,
      },
      {
        key: "laporan-stok",
        label: "Laporan Stok",
        icon: <BarChart3 size={18} />,
      },
    ],
  },
  // ===================== EKSTRA (Profile & Billing) =====================
  {
    type: "group",
    label: "AKUN & BISNIS",
    children: [
      {
        key: "profile",
        label: "Profile Outlet",
        icon: <UserRound size={18} />,
      },
      {
        key: "billing",
        label: "Paket & Tagihan",
        icon: <CreditCard size={18} />,
      },
    ],
  },
  // ===================== EKSTRA (AI FEATURE) =====================
  {
    type: "group",
    label: "AI",
    children: [
      {
        key: "laporan-ai",
        label: "Chat AI",
        icon: <Bot size={18} />,
      },
    ],
  },
  // ===================== EKSTRA (PUSAT BANTUAN FEATURE) =====================
  {
    type: "group",
    label: "CUSTOMER SERVICE",
    children: [
      {
        key: "pusat-bantuan",
        label: "Pusat Bantuan",
        icon: <Info size={18} />,
      },
    ],
  },
];

export default items2;
