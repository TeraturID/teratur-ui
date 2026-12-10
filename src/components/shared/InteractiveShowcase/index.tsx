import React, { useState, useEffect, useRef } from "react";
import {
  Monitor,
  ShoppingBag,
  Boxes,
  Sparkles,
  CreditCard,
  QrCode,
  ArrowRight,
  ChevronRight,
  TrendingUp,
  Users,
  Receipt,
  BarChart3,
  Zap,
  Package,
  AlertTriangle,
  CheckCircle2,
  Clock,
  DollarSign,
  ShoppingCart,
  Star,
  RefreshCw,
  Send,
  Bot,
  ChevronUp,
  Minus,
  Plus,
  Trash2,
  Coffee,
  GlassWater,
  Leaf,
  Croissant,
  IceCream,
  Milk,
  Candy,
  // TrendingDown,
  Lightbulb,
  PieChart,
  ClipboardList,
  Brain,
} from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "../../../router/routes";

// ===================== TYPES =====================
interface MenuItem {
  id: number;
  nama: string;
  harga: number;
  emoji: string;
  kategori: string;
  rating: number;
  terjual: number;
}

interface CartItem {
  item: MenuItem;
  qty: number;
}

// ===================== DATA =====================
const MENU_ITEMS: MenuItem[] = [
  { id: 1, nama: "Es Kopi Susu Teratur", harga: 22000, emoji: "coffee", kategori: "Kopi", rating: 4.9, terjual: 247 },
  { id: 2, nama: "Caramel Macchiato", harga: 32000, emoji: "glass", kategori: "Kopi", rating: 4.7, terjual: 183 },
  { id: 3, nama: "Matcha Latte Ice", harga: 25000, emoji: "leaf", kategori: "Non-Kopi", rating: 4.8, terjual: 156 },
  { id: 4, nama: "Croissant Almond", harga: 28000, emoji: "croissant", kategori: "Makanan", rating: 4.6, terjual: 89 },
  { id: 5, nama: "Waffle Ice Cream", harga: 41000, emoji: "icecream", kategori: "Makanan", rating: 4.9, terjual: 124 },
  { id: 6, nama: "Vanilla Latte Hot", harga: 28000, emoji: "coffee", kategori: "Kopi", rating: 4.5, terjual: 201 },
];

const MENU_ICON_MAP: Record<string, React.ElementType> = {
  coffee: Coffee,
  glass: GlassWater,
  leaf: Leaf,
  croissant: Croissant,
  icecream: IceCream,
};

const KATEGORI = ["Semua", "Kopi", "Non-Kopi", "Makanan"];

const STOCK_ROWS = [
  {
    nama: "Susu UHT Full Cream (1L)",
    icon: Milk,
    sisa: 8,
    maks: 50,
    rop: 27,
    satuan: "Karton",
    supplier: "CV Frisian Dairy",
    statusLabel: "Stok Kritis",
    statusColor: "red",
    reorderQty: 40,
    lastOrder: "3 hari lalu",
  },
  {
    nama: "Biji Kopi Arabika Gayo",
    icon: Coffee,
    sisa: 23,
    maks: 40,
    rop: 15,
    satuan: "kg",
    supplier: "UD Gayo Beans",
    statusLabel: "Stok Aman",
    statusColor: "green",
    reorderQty: 0,
    lastOrder: "1 minggu lalu",
  },
  {
    nama: "Sedotan Bio-Plastic 8mm",
    icon: GlassWater,
    sisa: 40,
    maks: 300,
    rop: 100,
    satuan: "Pack",
    supplier: "PT EcoPack",
    statusLabel: "Stok Menipis",
    statusColor: "amber",
    reorderQty: 300,
    lastOrder: "2 minggu lalu",
  },
  {
    nama: "Gula Aren Premium (1kg)",
    icon: Candy,
    sisa: 18,
    maks: 30,
    rop: 10,
    satuan: "kg",
    supplier: "CV Nusantara Sweet",
    statusLabel: "Stok Aman",
    statusColor: "green",
    reorderQty: 0,
    lastOrder: "5 hari lalu",
  },
];

const DASHBOARD_STATS = [
  { label: "Omset Hari Ini", value: "Rp 12,45 Jt", change: "+24%", icon: DollarSign, color: "#337DBC", bg: "#EFF6FF" },
  { label: "Total Transaksi", value: "147", change: "+18%", icon: Receipt, color: "#84C163", bg: "#F0FDF4" },
  { label: "Pelanggan Baru", value: "32", change: "+9%", icon: Users, color: "#8B5CF6", bg: "#F5F3FF" },
  { label: "Item Terjual", value: "468", change: "+31%", icon: ShoppingCart, color: "#F59E0B", bg: "#FFFBEB" },
];

const CHART_DATA = [
  { jam: "08.00", nilai: 35 },
  { jam: "09.00", nilai: 55 },
  { jam: "10.00", nilai: 48 },
  { jam: "11.00", nilai: 72 },
  { jam: "12.00", nilai: 91 },
  { jam: "13.00", nilai: 85 },
  { jam: "14.00", nilai: 68 },
  { jam: "15.00", nilai: 79 },
];

const AI_MESSAGES = [
  {
    role: "user" as const,
    text: "Menu apa yang paling menguntungkan minggu ini dan bahan mana yang hampir habis?",
  },
  {
    role: "ai" as const,
    text: null,
    insights: [
      { icon: TrendingUp, label: "Top Revenue", value: "Es Kopi Susu Teratur — Margin 68%", color: "#84C163" },
      { icon: AlertTriangle, label: "Stok Kritis", value: "Susu UHT habis dalam ~1 hari", color: "#EF4444" },
      { icon: Lightbulb, label: "Rekomendasi", value: "Bundle Paket Pagi → potensi +18% AOV", color: "#337DBC" },
    ],
  },
];

const QUICK_ACTIONS = [
  { icon: PieChart, label: "Laporan Omset Minggu Ini" },
  { icon: ClipboardList, label: "Daftar Re-Order Hari Ini" },
  { icon: Lightbulb, label: "Ide Promo Baru" },
  { icon: Package, label: "Cek Stok Semua Outlet" },
];

// ===================== MINI CHART =====================
const MiniBarChart: React.FC = () => {
  const maxVal = Math.max(...CHART_DATA.map((d) => d.nilai));
  return (
    <div className="space-y-2">
      <div className="flex items-end gap-1.5 h-24">
        {CHART_DATA.map((d, i) => {
          const height = (d.nilai / maxVal) * 100;
          const isActive = i === 4;
          return (
            <div key={i} className="flex-1 flex flex-col items-center gap-1 group relative">
              {isActive && (
                <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#1E293B] text-white text-[9px] font-bold px-1.5 py-0.5 rounded whitespace-nowrap z-10">
                  Rp {d.nilai * 136}K
                </div>
              )}
              <div
                className="w-full rounded-t-md transition-all duration-700"
                style={{
                  height: `${height}%`,
                  background: isActive
                    ? "linear-gradient(180deg, #337DBC, #00b4d8)"
                    : "linear-gradient(180deg, #E2E8F0, #CBD5E1)",
                  boxShadow: isActive ? "0 4px 12px rgba(51,125,188,0.35)" : "none",
                }}
              />
            </div>
          );
        })}
      </div>
      <div className="flex justify-between">
        {CHART_DATA.map((d, i) => (
          <span key={i} className="text-[8px] text-slate-400 font-medium flex-1 text-center">
            {d.jam.split(".")[0]}
          </span>
        ))}
      </div>
    </div>
  );
};

// ===================== TOP MENU PROGRESS =====================
const TopMenuRow: React.FC<{ menu: MenuItem; rank: number }> = ({ menu, rank }) => {
  const maxSold = 247;
  const pct = (menu.terjual / maxSold) * 100;
  const MenuIcon = MENU_ICON_MAP[menu.emoji] ?? Coffee;
  return (
    <div className="flex items-center gap-3">
      <span className="w-5 text-[11px] font-black text-slate-400 text-center">{rank}</span>
      <div className="w-6 h-6 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
        <MenuIcon className="w-3.5 h-3.5 text-slate-500" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs font-bold text-[#1E293B] truncate max-w-[120px]">{menu.nama}</span>
          <span className="text-[10px] font-black text-[#337DBC] shrink-0">{menu.terjual} terjual</span>
        </div>
        <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-1000"
            style={{
              width: `${pct}%`,
              background: rank === 1 ? "linear-gradient(90deg, #84C163, #2E7D32)" : rank === 2 ? "linear-gradient(90deg, #337DBC, #00b4d8)" : "#CBD5E1",
            }}
          />
        </div>
      </div>
    </div>
  );
};

// ===================== STOCK PROGRESS BAR =====================
const StockBar: React.FC<{ row: (typeof STOCK_ROWS)[0] }> = ({ row }) => {
  const pct = (row.sisa / row.maks) * 100;
  const ropPct = (row.rop / row.maks) * 100;
  const colorMap: Record<string, string> = {
    red: "#EF4444",
    green: "#84C163",
    amber: "#F59E0B",
  };
  const bgMap: Record<string, string> = {
    red: "bg-red-50",
    green: "bg-emerald-50",
    amber: "bg-amber-50",
  };
  const textMap: Record<string, string> = {
    red: "text-red-700 bg-red-100",
    green: "text-emerald-700 bg-emerald-100",
    amber: "text-amber-700 bg-amber-100",
  };
  const StockIcon = row.icon;
  return (
    <div className={`p-3.5 rounded-2xl border border-slate-200/80 ${bgMap[row.statusColor]} space-y-2.5`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
            <StockIcon className="w-4 h-4 text-slate-500" />
          </div>
          <div>
            <p className="text-xs font-extrabold text-[#1E293B] leading-tight">{row.nama}</p>
            <p className="text-[10px] text-slate-500">{row.supplier}</p>
          </div>
        </div>
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${textMap[row.statusColor]}`}>
          {row.statusLabel}
        </span>
      </div>
      {/* Progress bar */}
      <div className="relative h-2 bg-white rounded-full overflow-hidden border border-slate-200">
        <div
          className="absolute left-0 top-0 h-full rounded-full transition-all duration-1000"
          style={{ width: `${pct}%`, backgroundColor: colorMap[row.statusColor] }}
        />
        {/* ROP line */}
        <div
          className="absolute top-0 h-full w-0.5 bg-slate-400 opacity-60"
          style={{ left: `${ropPct}%` }}
        />
      </div>
      <div className="flex justify-between items-center">
        <span className="text-[10px] text-slate-500">
          Sisa: <strong className="text-[#1E293B]">{row.sisa} {row.satuan}</strong> / Maks: {row.maks}
        </span>
        {row.reorderQty > 0 ? (
          <button className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-[#337DBC] hover:bg-[#337DBC] hover:text-white transition">
            Pesan +{row.reorderQty}
          </button>
        ) : (
          <span className="text-[10px] text-slate-400 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-500" /> Aman
          </span>
        )}
      </div>
    </div>
  );
};

// ===================== MAIN COMPONENT =====================
const InteractiveShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"pos" | "dashboard" | "inventory" | "ai">("pos");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedMethod, setSelectedMethod] = useState<"QRIS" | "Tunai" | "Transfer">("QRIS");
  const [activeKategori, setActiveKategori] = useState("Semua");
  const [aiInput, setAiInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showAiResponse, setShowAiResponse] = useState(true);
  const [paySuccess, setPaySuccess] = useState(false);
  const [pulseStats, setPulseStats] = useState(false);
  const aiEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setPulseStats(true), 500);
    return () => clearTimeout(t);
  }, [activeTab]);

  const totalQty = cartItems.reduce((s, c) => s + c.qty, 0);
  const totalPrice = cartItems.reduce((s, c) => s + c.item.harga * c.qty, 0);
  const subtotal = totalPrice;
  const pajak = Math.round(totalPrice * 0.1);
  const grandTotal = subtotal + pajak;

  const filteredMenu = MENU_ITEMS.filter(
    (m) => activeKategori === "Semua" || m.kategori === activeKategori
  );

  const addToCart = (item: MenuItem) => {
    setCartItems((prev) => {
      const exist = prev.find((c) => c.item.id === item.id);
      if (exist) return prev.map((c) => c.item.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { item, qty: 1 }];
    });
  };

  const updateQty = (id: number, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((c) => c.item.id === id ? { ...c, qty: Math.max(0, c.qty + delta) } : c)
        .filter((c) => c.qty > 0)
    );
  };

  const handlePay = () => {
    if (cartItems.length === 0) return;
    setPaySuccess(true);
    setTimeout(() => {
      setPaySuccess(false);
      setCartItems([]);
    }, 2800);
  };

  const handleAiSend = () => {
    if (!aiInput.trim()) return;
    setIsTyping(true);
    setShowAiResponse(false);
    setTimeout(() => {
      setIsTyping(false);
      setShowAiResponse(true);
      setAiInput("");
    }, 1800);
  };

  const tabs = [
    { key: "pos" as const, icon: <Monitor className="w-4 h-4" />, label: "Kasir POS", mobileIcon: <Zap className="w-4 h-4" />, activeColor: "#337DBC" },
    { key: "dashboard" as const, icon: <BarChart3 className="w-4 h-4" />, label: "Dashboard", mobileIcon: <PieChart className="w-4 h-4" />, activeColor: "#8B5CF6" },
    { key: "inventory" as const, icon: <Boxes className="w-4 h-4" />, label: "Stok & ROP", mobileIcon: <Package className="w-4 h-4" />, activeColor: "#84C163" },
    { key: "ai" as const, icon: <Sparkles className="w-4 h-4" />, label: "Asisten AI", mobileIcon: <Brain className="w-4 h-4" />, activeColor: "#1E293B" },
  ];

  return (
    <section id="demo" className="w-full relative overflow-hidden py-10 sm:py-16 bg-transparent">
      <div className="relative max-w-7xl mx-auto px-2 sm:px-6 space-y-6">

        {/* ── Section Header - Left Aligned ── */}
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#84C163]/10 border border-[#84C163]/20 text-[#84C163] text-xs font-bold uppercase tracking-widest">
            <Zap className="w-3.5 h-3.5" />
            Interactive Live Demo
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#1E293B] tracking-tight leading-tight">
            Rasakan Langsung{" "}
            <span className="text-[#84C163]">
              Sistem TERATUR
            </span>
          </h2>
          <p className="text-base sm:text-lg text-[#64748B] leading-relaxed max-w-2xl">
            Simulasi nyata kasir POS, dashboard analitik real-time, manajemen stok otomatis, dan asisten AI — tanpa perlu registrasi.
          </p>
        </div>

        {/* ── Tab Controls - Left Aligned ── */}
        <div className="flex justify-start">
          <div className="inline-flex p-1.5 bg-white rounded-2xl border border-[#E9EDF3] shadow-md gap-1">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`relative flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all duration-300 ${
                    isActive ? "text-white shadow-lg" : "text-[#64748B] hover:text-[#1E293B] hover:bg-slate-50"
                  }`}
                  style={isActive ? { backgroundColor: tab.activeColor, boxShadow: `0 4px 16px ${tab.activeColor}35` } : {}}
                >
                  {tab.icon}
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.mobileIcon}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Main Preview Frame ── */}
        <div className="bg-white rounded-[2rem] border border-[#E9EDF3] shadow-[0_20px_80px_rgba(51,125,188,0.12)] overflow-hidden">
          {/* Frame header bar */}
          <div className="flex items-center gap-2 px-5 py-3.5 border-b border-[#F1F5F9] bg-[#FAFBFC]">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-amber-400" />
              <div className="w-3 h-3 rounded-full bg-emerald-400" />
            </div>
            <div className="flex-1 mx-4 bg-white rounded-lg border border-slate-200 h-6 flex items-center px-2.5 gap-1.5 max-w-xs">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-[10px] text-slate-400 font-mono">app.teratur.id</span>
            </div>
            <div className="flex items-center gap-2 ml-auto">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live Demo
              </span>
            </div>
          </div>

          {/* Frame content */}
          <div className="p-5 sm:p-7 md:p-8 min-h-[520px]">

            {/* ══════════════ TAB 1: KASIR POS ══════════════ */}
            {activeTab === "pos" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

                {/* Left: Menu */}
                <div className="lg:col-span-7 xl:col-span-8 space-y-4">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                    <div>
                      <h3 className="font-extrabold text-lg text-[#1E293B] flex items-center gap-2">
                        <Monitor className="w-5 h-5 text-[#337DBC]" />
                        Kasir POS — Outlet Flagship
                      </h3>
                      <p className="text-xs text-[#64748B] mt-0.5 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> 15:42 · Kasir: Dewi R.
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Kasir Aktif
                      </span>
                    </div>
                  </div>

                  {/* Kategori Filter */}
                  <div className="flex gap-2 flex-wrap">
                    {KATEGORI.map((k) => (
                      <button
                        key={k}
                        onClick={() => setActiveKategori(k)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                          activeKategori === k
                            ? "bg-[#337DBC] text-white shadow-md shadow-[#337DBC]/25"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        }`}
                      >
                        {k}
                      </button>
                    ))}
                  </div>

                  {/* Menu Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {filteredMenu.map((menu) => {
                      const inCart = cartItems.find((c) => c.item.id === menu.id);
                      return (
                        <button
                          key={menu.id}
                          onClick={() => addToCart(menu)}
                          className={`relative p-4 rounded-2xl border text-left space-y-2.5 group cursor-pointer transition-all duration-200 ${
                            inCart
                              ? "bg-[#EFF6FF] border-[#337DBC] shadow-md shadow-[#337DBC]/15"
                              : "bg-[#F8FAFC] border-[#E9EDF3] hover:bg-white hover:border-[#337DBC] hover:shadow-md hover:shadow-[#337DBC]/10"
                          }`}
                        >
                          {inCart && (
                            <div className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-[#337DBC] text-white text-[10px] font-black flex items-center justify-center">
                              {inCart.qty}
                            </div>
                          )}
                          {(() => { const MIcon = MENU_ICON_MAP[menu.emoji] ?? Coffee; return <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center mb-0.5"><MIcon className="w-5 h-5 text-slate-500" /></div>; })()}
                          <div>
                            <div className={`text-xs font-extrabold leading-tight line-clamp-2 transition ${inCart ? "text-[#337DBC]" : "text-[#1E293B] group-hover:text-[#337DBC]"}`}>
                              {menu.nama}
                            </div>
                            <div className="flex items-center gap-1 mt-1">
                              <Star className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
                              <span className="text-[9px] text-slate-400 font-medium">{menu.rating}</span>
                            </div>
                            <div className="text-xs font-black text-[#84C163] mt-1">
                              Rp {menu.harga.toLocaleString("id-ID")}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Cart */}
                <div className="lg:col-span-5 xl:col-span-4 bg-[#F8FAFC] rounded-2xl border border-[#E9EDF3] p-5 space-y-4 sticky top-4">
                  {/* Cart header */}
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <div className="font-extrabold text-sm text-[#1E293B] flex items-center gap-2">
                      <ShoppingBag className="w-4 h-4 text-[#337DBC]" />
                      Keranjang
                      {totalQty > 0 && (
                        <span className="bg-[#337DBC] text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center">
                          {totalQty}
                        </span>
                      )}
                    </div>
                    {cartItems.length > 0 && (
                      <button
                        onClick={() => setCartItems([])}
                        className="text-[11px] font-bold text-red-400 hover:text-red-600 flex items-center gap-0.5"
                      >
                        <Trash2 className="w-3 h-3" /> Kosongkan
                      </button>
                    )}
                  </div>

                  {/* Cart items */}
                  <div className="space-y-2 min-h-[100px]">
                    {cartItems.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-8 text-center">
                        <ShoppingCart className="w-8 h-8 text-slate-300 mb-2" />
                        <p className="text-xs text-[#94A3B8]">Klik menu untuk tambah item</p>
                      </div>
                    ) : (
                      cartItems.map((c) => {
                        const CIcon = MENU_ICON_MAP[c.item.emoji] ?? Coffee;
                        return (
                          <div key={c.item.id} className="flex items-center gap-2 bg-white p-2.5 rounded-xl border border-slate-200 text-xs">
                            <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center shrink-0"><CIcon className="w-4 h-4 text-slate-500" /></div>
                            <div className="flex-1 min-w-0">
                              <div className="font-bold text-[#1E293B] truncate text-[11px]">{c.item.nama}</div>
                              <div className="text-[10px] text-[#94A3B8]">
                                Rp {c.item.harga.toLocaleString("id-ID")}
                              </div>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                onClick={() => updateQty(c.item.id, -1)}
                                className="w-5 h-5 rounded-full bg-slate-100 hover:bg-red-100 flex items-center justify-center text-slate-600 hover:text-red-600 transition"
                              >
                                <Minus className="w-2.5 h-2.5" />
                              </button>
                              <span className="w-5 text-center font-black text-[#1E293B] text-[11px]">{c.qty}</span>
                              <button
                                onClick={() => updateQty(c.item.id, 1)}
                                className="w-5 h-5 rounded-full bg-slate-100 hover:bg-[#EFF6FF] flex items-center justify-center text-slate-600 hover:text-[#337DBC] transition"
                              >
                                <Plus className="w-2.5 h-2.5" />
                              </button>
                            </div>
                            <span className="text-[11px] font-black text-[#1E293B] shrink-0 w-16 text-right">
                              Rp {(c.item.harga * c.qty).toLocaleString("id-ID")}
                            </span>
                          </div>
                        );
                      })
                    )}
                  </div>

                  {/* Payment method */}
                  <div className="space-y-2 pt-1 border-t border-slate-200">
                    <span className="text-[11px] font-extrabold text-[#64748B] uppercase tracking-wide">Metode Bayar</span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(["QRIS", "Tunai", "Transfer"] as const).map((m) => (
                        <button
                          key={m}
                          onClick={() => setSelectedMethod(m)}
                          className={`p-2 rounded-xl text-[10px] font-bold border transition flex flex-col items-center gap-1 ${
                            selectedMethod === m
                              ? "bg-[#337DBC] text-white border-[#337DBC] shadow-md shadow-[#337DBC]/20"
                              : "bg-white text-[#64748B] border-slate-200 hover:border-[#337DBC]"
                          }`}
                        >
                          {m === "QRIS" ? <QrCode className="w-3.5 h-3.5" /> : m === "Tunai" ? <DollarSign className="w-3.5 h-3.5" /> : <CreditCard className="w-3.5 h-3.5" />}
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Total breakdown */}
                  <div className="pt-2 border-t border-slate-200 space-y-1.5">
                    <div className="flex justify-between text-[11px] text-slate-500">
                      <span>Subtotal</span>
                      <span>Rp {subtotal.toLocaleString("id-ID")}</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-slate-500">
                      <span>Pajak (10%)</span>
                      <span>Rp {pajak.toLocaleString("id-ID")}</span>
                    </div>
                    <div className="flex justify-between items-center pt-1.5 border-t border-dashed border-slate-300">
                      <span className="text-xs text-[#64748B] font-bold">TOTAL</span>
                      <span className="text-lg font-black text-[#2E7D32]">
                        Rp {grandTotal.toLocaleString("id-ID")}
                      </span>
                    </div>
                  </div>

                  {/* Pay Button */}
                  {paySuccess ? (
                    <div className="w-full bg-emerald-50 border border-emerald-200 rounded-2xl py-3.5 flex flex-col items-center gap-1 text-emerald-700">
                      <CheckCircle2 className="w-6 h-6" />
                      <span className="text-xs font-extrabold">Transaksi Berhasil!</span>
                      <span className="text-[10px] text-emerald-500">Struk sedang dicetak...</span>
                    </div>
                  ) : (
                    <button
                      onClick={handlePay}
                      disabled={cartItems.length === 0}
                      className={`w-full font-extrabold text-sm py-3.5 px-4 rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 ${
                        cartItems.length > 0
                          ? "bg-gradient-to-r from-[#84C163] to-[#5fa33a] text-white shadow-lg shadow-[#84C163]/30 hover:shadow-xl hover:scale-[1.01] active:scale-100"
                          : "bg-slate-100 text-slate-400 cursor-not-allowed"
                      }`}
                    >
                      <Receipt className="w-4 h-4" />
                      Bayar & Cetak Struk
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* ══════════════ TAB 2: DASHBOARD ══════════════ */}
            {activeTab === "dashboard" && (
              <div className="space-y-6">
                {/* Dashboard header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <h3 className="font-extrabold text-lg text-[#1E293B] flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-[#8B5CF6]" />
                      Dashboard Analitik
                    </h3>
                    <p className="text-xs text-[#64748B] mt-0.5">Sabtu, 2 Agustus 2026 · Data real-time</p>
                  </div>
                  <button className="inline-flex items-center gap-1.5 text-xs font-bold text-[#337DBC] bg-[#EFF6FF] px-3.5 py-2 rounded-xl border border-[#337DBC]/20 hover:bg-[#337DBC] hover:text-white transition self-start sm:self-auto">
                    <RefreshCw className="w-3 h-3" /> Refresh
                  </button>
                </div>

                {/* KPI Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {DASHBOARD_STATS.map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                      <div
                        key={i}
                        className={`p-4 rounded-2xl border border-slate-200/80 transition-all duration-500 ${pulseStats ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
                        style={{ transitionDelay: `${i * 80}ms`, backgroundColor: stat.bg }}
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div
                            className="w-9 h-9 rounded-xl flex items-center justify-center"
                            style={{ backgroundColor: stat.color + "20" }}
                          >
                            <Icon className="w-4 h-4" style={{ color: stat.color }} />
                          </div>
                          <span className="text-[10px] font-black text-emerald-600 bg-emerald-100 px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                            <ChevronUp className="w-2.5 h-2.5" />
                            {stat.change}
                          </span>
                        </div>
                        <div className="text-lg font-black text-[#1E293B]">{stat.value}</div>
                        <div className="text-[10px] text-[#64748B] font-medium mt-0.5">{stat.label}</div>
                      </div>
                    );
                  })}
                </div>

                {/* Chart + Top Menu */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  {/* Revenue Chart */}
                  <div className="lg:col-span-7 bg-[#F8FAFC] rounded-2xl border border-[#E9EDF3] p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-extrabold text-[#1E293B]">Omset per Jam Hari Ini</h4>
                        <p className="text-[10px] text-slate-400">Puncak: 12.00 — Rp 12,38 Jt</p>
                      </div>
                      <TrendingUp className="w-4 h-4 text-[#337DBC]" />
                    </div>
                    <MiniBarChart />
                    <div className="flex items-center gap-4 pt-1">
                      <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-sm bg-gradient-to-b from-[#337DBC] to-[#00b4d8]" />
                        <span className="text-[10px] text-slate-400">Jam ini</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-sm bg-slate-200" />
                        <span className="text-[10px] text-slate-400">Jam lain</span>
                      </div>
                    </div>
                  </div>

                  {/* Top Menu */}
                  <div className="lg:col-span-5 bg-[#F8FAFC] rounded-2xl border border-[#E9EDF3] p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-extrabold text-[#1E293B]">Menu Terlaris</h4>
                      <span className="text-[10px] font-bold text-[#337DBC]">7 hari terakhir</span>
                    </div>
                    <div className="space-y-3">
                      {MENU_ITEMS.sort((a, b) => b.terjual - a.terjual)
                        .slice(0, 4)
                        .map((menu, rank) => (
                          <TopMenuRow key={menu.id} menu={menu} rank={rank + 1} />
                        ))}
                    </div>
                  </div>
                </div>

                {/* Activity Feed */}
                <div className="bg-[#F8FAFC] rounded-2xl border border-[#E9EDF3] p-4">
                  <h4 className="text-xs font-extrabold text-[#1E293B] mb-3">Transaksi Terakhir</h4>
                  <div className="space-y-2">
                    {[
                      { time: "15:41", item: "Es Kopi Susu × 2, Croissant × 1", total: "Rp 72.000", method: "QRIS" },
                      { time: "15:38", item: "Matcha Latte × 1", total: "Rp 25.000", method: "Tunai" },
                      { time: "15:33", item: "Waffle Ice Cream × 2, Vanilla Latte × 1", total: "Rp 110.000", method: "Transfer" },
                    ].map((tx, i) => (
                      <div key={i} className="flex items-center gap-3 bg-white rounded-xl px-3.5 py-2.5 border border-slate-200/80">
                        <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[11px] font-bold text-[#1E293B] truncate">{tx.item}</p>
                          <p className="text-[9px] text-slate-400">{tx.time} · {tx.method}</p>
                        </div>
                        <span className="text-[11px] font-black text-[#2E7D32] shrink-0">{tx.total}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ══════════════ TAB 3: INVENTORY ══════════════ */}
            {activeTab === "inventory" && (
              <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <h3 className="font-extrabold text-lg text-[#1E293B] flex items-center gap-2">
                      <Package className="w-5 h-5 text-[#84C163]" />
                      Manajemen Stok & Re-Order Point
                    </h3>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      Sistem memprediksi kebutuhan restok otomatis sebelum stok habis
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl bg-orange-100 text-orange-700 border border-orange-200 w-fit shrink-0">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    2 Item Perlu Perhatian
                  </div>
                </div>

                {/* Stock Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {STOCK_ROWS.map((row, i) => (
                    <StockBar key={i} row={row} />
                  ))}
                </div>

                {/* ROP Formula */}
                <div className="bg-gradient-to-r from-[#EFF6FF] to-[#F0FFF4] border border-[#337DBC]/20 rounded-2xl p-5">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#337DBC]/15 flex items-center justify-center shrink-0 mt-0.5">
                      <Zap className="w-4 h-4 text-[#337DBC]" />
                    </div>
                    <div>
                      <h4 className="text-sm font-extrabold text-[#1E293B] mb-1">Formula ROP TERATUR</h4>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                        <span className="bg-white border border-slate-200 px-2 py-1 rounded-lg font-mono font-bold text-[#337DBC]">ROP</span>
                        <span className="font-bold">=</span>
                        <span className="bg-white border border-slate-200 px-2 py-1 rounded-lg font-mono">Stok Minimum</span>
                        <span className="font-bold">+</span>
                        <span className="bg-white border border-slate-200 px-2 py-1 rounded-lg font-mono">(Avg Harian × Lead Time)</span>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-2">
                        Dihitung otomatis setiap hari dari data transaksi real-time. Garis abu-abu pada bar menunjukkan posisi batas ROP.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ══════════════ TAB 4: AI ASSISTANT ══════════════ */}
            {activeTab === "ai" && (
              <div className="space-y-5">
                {/* Header */}
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#337DBC] to-[#84C163] flex items-center justify-center shadow-lg shadow-[#337DBC]/25">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-extrabold text-base text-[#1E293B]">Asisten AI TERATUR</h3>
                    <p className="text-[10px] text-[#64748B]">Analisis bisnis, prediksi omset, dan alert stok berbasis AI</p>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Online
                  </span>
                </div>

                {/* Chat Area */}
                <div className="space-y-4 min-h-[220px]">
                  {/* User bubble */}
                  <div className="flex items-end gap-2.5 flex-row-reverse">
                    <div className="w-8 h-8 rounded-xl bg-[#337DBC] text-white flex items-center justify-center font-extrabold text-[10px] shrink-0">
                      YOU
                    </div>
                    <div className="max-w-md p-3.5 bg-[#337DBC] text-white rounded-2xl rounded-br-none text-xs font-medium leading-relaxed shadow-lg shadow-[#337DBC]/25">
                      {AI_MESSAGES[0].text}
                    </div>
                  </div>

                  {/* AI bubble */}
                  {isTyping && (
                    <div className="flex items-end gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#84C163] to-[#2E7D32] text-white flex items-center justify-center shrink-0">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div className="p-3.5 bg-[#F8FAFC] border border-[#E9EDF3] rounded-2xl rounded-tl-none">
                        <div className="flex items-center gap-1">
                          <div className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                          <div className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                          <div className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "300ms" }} />
                        </div>
                      </div>
                    </div>
                  )}

                  {showAiResponse && !isTyping && (
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#84C163] to-[#2E7D32] text-white flex items-center justify-center text-[10px] font-extrabold shrink-0">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div className="flex-1 p-4 bg-[#F8FAFC] text-[#1E293B] rounded-2xl rounded-tl-none border border-[#E9EDF3] space-y-3">
                        <p className="text-xs font-extrabold text-[#337DBC] flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5" /> Analisis AI TERATUR
                        </p>
                        <div className="space-y-2">
                          {AI_MESSAGES[1].insights?.map((insight, i) => {
                            const InsightIcon = insight.icon;
                            return (
                            <div key={i} className="flex items-start gap-2.5 p-2.5 bg-white rounded-xl border border-slate-200">
                              <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: insight.color + "18" }}>
                                <InsightIcon className="w-3.5 h-3.5" style={{ color: insight.color }} />
                              </div>
                              <div>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">{insight.label}</p>
                                <p className="text-xs font-bold text-[#1E293B]">{insight.value}</p>
                              </div>
                            </div>
                          );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={aiEndRef} />
                </div>

                {/* Quick actions */}
                <div className="space-y-2">
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wide">Pertanyaan Cepat</p>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_ACTIONS.map((action) => {
                      const QIcon = action.icon;
                      return (
                      <button
                        key={action.label}
                        onClick={() => { setAiInput(action.label); }}
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-white text-[#337DBC] hover:bg-[#337DBC] hover:text-white px-3 py-1.5 rounded-xl border border-[#337DBC]/20 transition"
                      >
                        <QIcon className="w-3 h-3" />
                        {action.label}
                      </button>
                      );
                    })}
                  </div>
                </div>

                {/* Input bar */}
                <div className="flex gap-2 items-center bg-[#F8FAFC] border border-[#E9EDF3] rounded-2xl p-2 focus-within:border-[#337DBC] focus-within:shadow-md transition">
                  <input
                    type="text"
                    value={aiInput}
                    onChange={(e) => setAiInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleAiSend()}
                    placeholder="Tanya tentang bisnis Anda..."
                    className="flex-1 bg-transparent text-xs text-[#1E293B] placeholder-slate-400 outline-none px-2 font-medium"
                  />
                  <button
                    onClick={handleAiSend}
                    className="w-8 h-8 rounded-xl bg-[#337DBC] hover:bg-[#2868a8] text-white flex items-center justify-center transition shadow-md shadow-[#337DBC]/25"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>

        {/* ── Feature Highlights ── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { icon: Zap, label: "Transaksi Instan", desc: "< 3 detik per order" },
            { icon: Package, label: "ROP Otomatis", desc: "Pesan stok sebelum habis" },
            { icon: Brain, label: "AI Insights", desc: "Analisis bisnis 24/7" },
            { icon: BarChart3, label: "Laporan Realtime", desc: "Data langsung, akurat" },
          ].map((f, i) => {
            const FIcon = f.icon;
            return (
            <div key={i} className="bg-white rounded-2xl border border-[#E9EDF3] p-4 text-center hover:border-[#337DBC]/30 hover:shadow-md transition group">
              <div className="w-9 h-9 rounded-xl bg-[#EFF6FF] flex items-center justify-center mx-auto mb-2.5">
                <FIcon className="w-4 h-4 text-[#337DBC]" />
              </div>
              <div className="text-xs font-extrabold text-[#1E293B] group-hover:text-[#337DBC] transition">{f.label}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{f.desc}</div>
            </div>
            );
          })}
        </div>

        {/* ── Footer CTA ── */}
        <div className="relative overflow-hidden bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0a2a45] p-7 sm:p-10 rounded-3xl text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl border border-white/5">
          {/* BG blobs */}
          <div className="absolute top-0 right-0 w-[300px] h-[200px] bg-[#337DBC]/20 rounded-full blur-[60px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[200px] h-[150px] bg-[#84C163]/15 rounded-full blur-[50px] pointer-events-none" />

          <div className="relative space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[10px] font-bold uppercase tracking-widest text-slate-300 mb-1">
              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
              14 Hari Gratis · Tanpa Kartu Kredit
            </div>
            <h4 className="text-xl sm:text-2xl font-black">Tertarik Pakai Semua Fiturnya?</h4>
            <p className="text-sm text-slate-400 max-w-sm">
              Bergabung dengan 2.000+ bisnis yang sudah menggunakan TERATUR untuk kelola usaha lebih efisien.
            </p>
          </div>
          <div className="relative flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              to={ROUTES.AUTH.REGISTER}
              className="bg-gradient-to-r from-[#84C163] to-[#5fa33a] hover:from-[#75b254] hover:to-[#4f8f30] text-slate-900 font-extrabold text-sm py-3.5 px-7 rounded-2xl transition-all shadow-lg shadow-[#84C163]/30 hover:shadow-xl hover:scale-[1.02] flex items-center gap-2 whitespace-nowrap"
            >
              Mulai Gratis Sekarang <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to={ROUTES.AUTH.LOGIN}
              className="bg-white/10 hover:bg-white/20 text-white font-bold text-sm py-3.5 px-6 rounded-2xl border border-white/15 transition flex items-center gap-2 whitespace-nowrap"
            >
              Masuk ke Akun <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};

export default InteractiveShowcase;
