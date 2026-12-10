import {
  UserOutlined,
  FileTextOutlined,
  QuestionCircleOutlined,
} from "@ant-design/icons";
import {
  Bot,
  Plus,
  LayoutDashboard,
  Database,
  Archive,
  BarChart3,
  ShoppingCart,
  Users,
} from "lucide-react";

const navItems = [
  {
    key: "dashboard-statistik",
    label: "Dashboard",
    icon: <LayoutDashboard className="w-4 h-4 sm:w-5 sm:h-5" />,
  },
  {
    key: "laporan-transaksi",
    label: "Transaksi",
    icon: <FileTextOutlined className="text-base sm:text-lg" />,
  },
  {
    key: "menu",
    label: "Menu",
    icon: <Plus className="w-5 h-5 sm:w-6 sm:h-6" />,
    isCenterAction: true,
  },
  {
    key: "laporan-ai",
    label: "Chat AI",
    icon: <Bot className="w-4 h-4 sm:w-5 sm:h-5" />,
  },
  {
    key: "profile",
    label: "Profil",
    icon: <UserOutlined className="text-base sm:text-lg" />,
  },
];

const floatingMenuItems = [
  { key: "master-data", label: "Master Data", icon: <Database className="w-4 h-4" /> },
  { key: "persediaan", label: "Persediaan", icon: <Archive className="w-4 h-4" /> },
  { key: "pengeluaran", label: "Pengeluaran", icon: <ShoppingCart className="w-4 h-4" /> },
  { key: "karyawan", label: "Karyawan & Shift", icon: <Users className="w-4 h-4" /> },
  { key: "laporan-stok", label: "Laporan Stok", icon: <BarChart3 className="w-4 h-4" /> },
  {
    key: "pusat-bantuan",
    label: "Pusat Bantuan",
    icon: <QuestionCircleOutlined className="text-sm" />,
  },
];

export { floatingMenuItems, navItems };
