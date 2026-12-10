import React, { useState } from "react";
import {
  PackageCheck,
  AlertTriangle,
  TrendingDown,
  TrendingUp,
  Search,
  Download,
  Layers,
  ArrowUpRight,
  ArrowDownLeft,
  Boxes,
  ShoppingCart,
  Sparkles,
  CheckCircle2,
  Clock,
  ChevronRight,
  FileSpreadsheet,
  FileText,
} from "lucide-react";
import {
  Table,
  Tag,
  Input,
  Select,
  DatePicker,
  Button,
  Progress,
  Card,
  Dropdown,
} from "antd";
import type { MenuProps } from "antd";
import DashboardLayout from "../../layouts/dashboard/default";
import { useStockReport } from "../../hooks/useReports";
import { ExportReportModal } from "../../components/shared/ExportReportModal";

// ===================== TYPES =====================
interface StockItem {
  id: string;
  kodeBarang: string;
  namaBarang: string;
  kategori: string;
  stokAwal: number;
  masuk: number;
  keluar: number;
  stokAkhir: number;
  satuan: string;
  stokMin: number;
  biayaPerSatuan: number;
  totalNilai: number;
  statusStok: "Aman" | "Menipis" | "Kritis" | "Overstock";
  leadTimeHari: number; // Waktu tunggu supplier (hari)
  pemakaianHarian: number; // Rata-rata pemakaian per hari
  reorderPoint: number; // Batas Re-Order (Stok Min + (Pemakaian x Lead Time))
  reorderRekomendasi: number; // Jumlah yang disarankan dibeli
  supplier: string;
  estimasiHabisHari: number; // Berapa hari lagi stok habis
}

// ===================== MOCK DATA =====================
const initialStockReports: StockItem[] = [
  {
    id: "STK-001",
    kodeBarang: "BHN-001",
    namaBarang: "Biji Kopi Arabika Gayo (1kg)",
    kategori: "Bahan Baku",
    stokAwal: 45,
    masuk: 20,
    keluar: 42,
    stokAkhir: 23,
    satuan: "kg",
    stokMin: 15,
    biayaPerSatuan: 185000,
    totalNilai: 4255000,
    statusStok: "Aman",
    leadTimeHari: 3,
    pemakaianHarian: 4.5,
    reorderPoint: 28, // 15 + (4.5 * 3) = 28.5 -> 28
    reorderRekomendasi: 35,
    supplier: "PT Kopi Nusantara",
    estimasiHabisHari: 5,
  },
  {
    id: "STK-002",
    kodeBarang: "BHN-002",
    namaBarang: "Susu UHT Full Cream (1L)",
    kategori: "Bahan Baku",
    stokAwal: 80,
    masuk: 40,
    keluar: 112,
    stokAkhir: 8,
    satuan: "karton",
    stokMin: 15,
    biayaPerSatuan: 195000,
    totalNilai: 1560000,
    statusStok: "Kritis",
    leadTimeHari: 2,
    pemakaianHarian: 6,
    reorderPoint: 27,
    reorderRekomendasi: 40,
    supplier: "CV Frisian Dairy",
    estimasiHabisHari: 1,
  },
  {
    id: "STK-003",
    kodeBarang: "BHN-003",
    namaBarang: "Sirup Karamel Monin (700ml)",
    kategori: "Bahan Tambahan",
    stokAwal: 18,
    masuk: 0,
    keluar: 6,
    stokAkhir: 12,
    satuan: "botol",
    stokMin: 10,
    biayaPerSatuan: 145000,
    totalNilai: 1740000,
    statusStok: "Menipis",
    leadTimeHari: 4,
    pemakaianHarian: 1.2,
    reorderPoint: 15,
    reorderRekomendasi: 12,
    supplier: "PT Flavor Indonesia",
    estimasiHabisHari: 10,
  },
  {
    id: "STK-004",
    kodeBarang: "PKG-001",
    namaBarang: "Paper Cup 12oz Eco",
    kategori: "Kemasan",
    stokAwal: 1200,
    masuk: 2000,
    keluar: 1850,
    stokAkhir: 1350,
    satuan: "pcs",
    stokMin: 500,
    biayaPerSatuan: 850,
    totalNilai: 1147500,
    statusStok: "Aman",
    leadTimeHari: 5,
    pemakaianHarian: 120,
    reorderPoint: 1100,
    reorderRekomendasi: 2000,
    supplier: "PT EcoPack Solution",
    estimasiHabisHari: 11,
  },
  {
    id: "STK-005",
    kodeBarang: "BHN-004",
    namaBarang: "Bubuk Matcha Matcha-Grade A (500g)",
    kategori: "Bahan Baku",
    stokAwal: 10,
    masuk: 15,
    keluar: 3,
    stokAkhir: 22,
    satuan: "pouch",
    stokMin: 5,
    biayaPerSatuan: 220000,
    totalNilai: 4840000,
    statusStok: "Overstock",
    leadTimeHari: 7,
    pemakaianHarian: 0.5,
    reorderPoint: 8,
    reorderRekomendasi: 0,
    supplier: "Japan Import Tea",
    estimasiHabisHari: 44,
  },
  {
    id: "STK-006",
    kodeBarang: "PKG-002",
    namaBarang: "Sedotan Bio-Plastic 8mm",
    kategori: "Kemasan",
    stokAwal: 500,
    masuk: 0,
    keluar: 460,
    stokAkhir: 40,
    satuan: "pack",
    stokMin: 100,
    biayaPerSatuan: 12000,
    totalNilai: 480000,
    statusStok: "Kritis",
    leadTimeHari: 3,
    pemakaianHarian: 25,
    reorderPoint: 175,
    reorderRekomendasi: 300,
    supplier: "PT EcoPack Solution",
    estimasiHabisHari: 1,
  },
];

const LaporanStokContent: React.FC = () => {
  const [search, setSearch] = useState("");
  const [selectedKategori, setSelectedKategori] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");
  const [activeTab, setActiveTab] = useState<"semua" | "reorder" | "mutasi">(
    "semua",
  );
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState<"xlsx" | "csv" | "pdf">("xlsx");

  // Koneksi BE via useStockReport
  const { data: stockReportRes } = useStockReport({
    search: search || undefined,
  });

  const items: StockItem[] =
    stockReportRes?.data && stockReportRes.data.length > 0
      ? stockReportRes.data.map((r) => {
          const catMap: Record<string, string> = {
            dairy: "Susu & Olahan",
            coffee_bean: "Biji Kopi",
            syrup: "Sirup & Pemanis",
            packaging: "Kemasan",
            flavor_powder: "Bubuk Flavor",
          };
          const statMap: Record<string, StockItem["statusStok"]> = {
            ok: "Aman",
            low: "Menipis",
            critical: "Kritis",
            overstock: "Overstock",
          };

          return {
            id: r.id,
            kodeBarang: r.sku,
            namaBarang: r.name,
            kategori: catMap[r.category] || "Bahan Baku",
            stokAwal: Number(r.stokAwal) || 0,
            masuk: Number(r.masuk) || 0,
            keluar: Number(r.keluar) || 0,
            stokAkhir: Number(r.stokAkhir) || 0,
            satuan: r.uom,
            stokMin: Number(r.minStock) || 0,
            biayaPerSatuan: Number(r.biayaPerSatuan) || 0,
            totalNilai: Number(r.totalNilai) || 0,
            statusStok: statMap[r.status] || "Aman",
            leadTimeHari: Number(r.leadTimeDays) || 3,
            pemakaianHarian: Number(r.dailyUsage) || 1,
            reorderPoint: Number(r.rop) || 10,
            reorderRekomendasi: Number(r.reorderQty) || 0,
            supplier: r.supplierName || "Supplier Mitra",
            estimasiHabisHari: Number(r.daysToStockout) || 7,
          };
        })
      : initialStockReports;

  // Summary Metrics
  const totalBarang = items.length;
  const totalNilaiStok = items.reduce((acc, curr) => acc + curr.totalNilai, 0);
  const stokKritisCount = items.filter(
    (i) => i.statusStok === "Kritis" || i.statusStok === "Menipis",
  ).length;
  const barangPerluReorder = items.filter(
    (i) => i.stokAkhir <= i.reorderPoint,
  ).length;

  // Filtered Data
  const filteredData = items.filter((item) => {
    const matchSearch =
      item.namaBarang.toLowerCase().includes(search.toLowerCase()) ||
      item.kodeBarang.toLowerCase().includes(search.toLowerCase()) ||
      item.supplier.toLowerCase().includes(search.toLowerCase());
    const matchKategori =
      selectedKategori === "All" || item.kategori === selectedKategori;
    const matchStatus =
      selectedStatus === "All" || item.statusStok === selectedStatus;
    const matchTab =
      activeTab === "semua"
        ? true
        : activeTab === "reorder"
          ? item.stokAkhir <= item.reorderPoint
          : true;
    return matchSearch && matchKategori && matchStatus && matchTab;
  });

  const exportMenuItems: MenuProps["items"] = [
    {
      key: "csv",
      icon: <FileSpreadsheet className="w-4 h-4 text-[#2E7D32]" />,
      label: "Export Excel / CSV (.xlsx)",
      onClick: () => {
        setExportFormat("xlsx");
        setIsExportModalOpen(true);
      },
    },
    {
      key: "pdf",
      icon: <FileText className="w-4 h-4 text-[#DC2626]" />,
      label: "Export Dokumen PDF (.pdf)",
      onClick: () => {
        setExportFormat("pdf");
        setIsExportModalOpen(true);
      },
    },
  ];

  // Table Columns Definition
  const columns = [
    {
      title: "Barang & Kode",
      dataIndex: "namaBarang",
      key: "namaBarang",
      render: (_: any, record: StockItem) => (
        <div>
          <div className="font-bold text-[#1E293B] hover:text-[#337DBC] cursor-pointer transition">
            {record.namaBarang}
          </div>
          <div className="flex items-center gap-2 text-xs text-[#94A3B8] mt-0.5">
            <span className="font-mono bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
              {record.kodeBarang}
            </span>
            <span>• {record.kategori}</span>
          </div>
        </div>
      ),
    },
    {
      title: "Mutasi Periode Ini",
      key: "mutasi",
      render: (_: any, record: StockItem) => (
        <div className="text-xs space-y-0.5">
          <div className="flex items-center justify-between gap-3 text-[#64748B]">
            <span>Awal:</span>
            <span className="font-semibold">
              {record.stokAwal} {record.satuan}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3 text-[#2E7D32]">
            <span className="flex items-center gap-0.5">
              <ArrowDownLeft className="w-3 h-3" /> Masuk:
            </span>
            <span className="font-semibold">+{record.masuk}</span>
          </div>
          <div className="flex items-center justify-between gap-3 text-[#DC2626]">
            <span className="flex items-center gap-0.5">
              <ArrowUpRight className="w-3 h-3" /> Keluar:
            </span>
            <span className="font-semibold">-{record.keluar}</span>
          </div>
        </div>
      ),
    },
    {
      title: "Sisa Stok Saat Ini",
      dataIndex: "stokAkhir",
      key: "stokAkhir",
      sorter: (a: StockItem, b: StockItem) => a.stokAkhir - b.stokAkhir,
      render: (stokAkhir: number, record: StockItem) => {
        const percent = Math.min(
          Math.round((stokAkhir / (record.reorderPoint * 2)) * 100),
          100,
        );
        let strokeColor = "#84C163";
        if (record.statusStok === "Kritis") strokeColor = "#EF4444";
        if (record.statusStok === "Menipis") strokeColor = "#F59E0B";

        return (
          <div className="w-36">
            <div className="flex justify-between items-center mb-1">
              <span className="font-extrabold text-sm text-[#1E293B]">
                {stokAkhir}{" "}
                <span className="text-xs font-normal text-[#64748B]">
                  {record.satuan}
                </span>
              </span>
              <span className="text-[10px] text-[#94A3B8]">
                Min: {record.stokMin}
              </span>
            </div>
            <Progress
              percent={percent}
              showInfo={false}
              strokeColor={strokeColor}
              size="small"
            />
            <div className="text-[10px] text-[#64748B] mt-0.5 flex items-center justify-between">
              <span>Est. habis:</span>
              <span
                className={`font-bold ${record.estimasiHabisHari <= 2 ? "text-[#DC2626]" : "text-[#334155]"}`}
              >
                ~{record.estimasiHabisHari} Hari
              </span>
            </div>
          </div>
        );
      },
    },
    {
      title: "Status Stok",
      dataIndex: "statusStok",
      key: "statusStok",
      render: (status: StockItem["statusStok"]) => {
        const colorMap = {
          Aman: {
            color: "success",
            text: "Aman",
            icon: <CheckCircle2 className="w-3 h-3" />,
          },
          Menipis: {
            color: "warning",
            text: "Menipis",
            icon: <AlertTriangle className="w-3 h-3" />,
          },
          Kritis: {
            color: "error",
            text: "Stok Kritis",
            icon: <TrendingDown className="w-3 h-3" />,
          },
          Overstock: {
            color: "processing",
            text: "Overstock",
            icon: <TrendingUp className="w-3 h-3" />,
          },
        };
        const st = colorMap[status];
        return (
          <Tag
            color={st.color}
            className="font-semibold rounded-full px-2.5 py-0.5 flex items-center gap-1 w-fit"
          >
            {st.icon} {st.text}
          </Tag>
        );
      },
    },
    {
      title: "Analisis Re-Order (ROP)",
      key: "reorder",
      render: (_: any, record: StockItem) => {
        const isNeedReorder = record.stokAkhir <= record.reorderPoint;
        return (
          <div className="text-xs">
            <div className="flex items-center justify-between text-[#64748B] mb-0.5">
              <span>Batas ROP:</span>
              <span className="font-semibold text-[#1E293B]">
                {record.reorderPoint} {record.satuan}
              </span>
            </div>
            {isNeedReorder ? (
              <div className="bg-[#FFF5F5] border border-[#FCA5A5] p-1.5 rounded-lg mt-1 text-[11px]">
                <div className="text-[#DC2626] font-bold flex items-center gap-1">
                  <ShoppingCart className="w-3 h-3" /> Saran Pesan: +
                  {record.reorderRekomendasi} {record.satuan}
                </div>
                <div className="text-[#94A3B8] text-[10px] mt-0.5">
                  Supplier: {record.supplier}
                </div>
              </div>
            ) : (
              <div className="text-[#2E7D32] text-[11px] font-medium flex items-center gap-1 mt-1">
                <CheckCircle2 className="w-3 h-3" /> Belum perlu order
              </div>
            )}
          </div>
        );
      },
    },
    {
      title: "Nilai Stok (Rp)",
      dataIndex: "totalNilai",
      key: "totalNilai",
      sorter: (a: StockItem, b: StockItem) => a.totalNilai - b.totalNilai,
      render: (val: number, record: StockItem) => (
        <div>
          <div className="font-bold text-sm text-[#1E293B]">
            Rp {val.toLocaleString("id-ID")}
          </div>
          <div className="text-[10px] text-[#94A3B8]">
            @ Rp {record.biayaPerSatuan.toLocaleString("id-ID")}/{record.satuan}
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 mx-auto">
      {/* Header Page */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-[#E9EDF3] shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-[#E8F5E9] text-[#2E7D32] rounded-xl">
              <Boxes className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-[#1E293B]">
                Laporan & Analisis Stok
              </h1>
              <p className="text-xs text-[#64748B]">
                Pantau mutasi persediaan, barang kritis, dan perkiraan otomatis
                Re-Order Point (ROP)
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <DatePicker.RangePicker
            className="rounded-xl border-[#E9EDF3]"
            placeholder={["Tgl Mulai", "Tgl Akhir"]}
          />
          <Dropdown menu={{ items: exportMenuItems }} placement="bottomRight">
            <Button
              icon={<Download className="w-4 h-4 text-[#337DBC]" />}
              className="rounded-xl font-bold border-[#E9EDF3] text-[#337DBC] hover:bg-[#EFF6FF]"
            >
              Export
            </Button>
          </Dropdown>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Nilai Stok */}
        <Card className="rounded-2xl border-[#E9EDF3] shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">
              Total Nilai Persediaan
            </span>
            <div className="p-2 bg-[#EFF6FF] text-[#337DBC] rounded-lg">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-[#1E293B]">
            Rp {totalNilaiStok.toLocaleString("id-ID")}
          </div>
          <p className="text-xs text-[#84C163] font-semibold mt-1 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Terdaftar dari{" "}
            {totalBarang} item bahan baku & kemasan
          </p>
        </Card>

        {/* Perlu Reorder Point */}
        <Card className="rounded-2xl border-[#E9EDF3] shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">
              Perlu Re-Order (ROP)
            </span>
            <div className="p-2 bg-[#FFF7ED] text-[#EA580C] rounded-lg">
              <ShoppingCart className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-[#EA580C]">
            {barangPerluReorder}{" "}
            <span className="text-sm font-normal text-[#64748B]">Item</span>
          </div>
          <p className="text-xs text-[#EA580C] font-semibold mt-1 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> Stok menyentuh/di bawah batas
            minimum ROP
          </p>
        </Card>

        {/* Stok Kritis & Menipis */}
        <Card className="rounded-2xl border-[#E9EDF3] shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">
              Stok Kritis & Menipis
            </span>
            <div className="p-2 bg-[#FFF5F5] text-[#DC2626] rounded-lg">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-[#DC2626]">
            {stokKritisCount}{" "}
            <span className="text-sm font-normal text-[#64748B]">Item</span>
          </div>
          <p className="text-xs text-[#DC2626] font-semibold mt-1 flex items-center gap-1">
            <TrendingDown className="w-3.5 h-3.5" /> Segera lakukan restok agar
            penjualan tidak terhambat
          </p>
        </Card>

        {/* Total Item Terdaftar */}
        <Card className="rounded-2xl border-[#E9EDF3] shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">
              Total Jenis Barang
            </span>
            <div className="p-2 bg-[#E8F5E9] text-[#2E7D32] rounded-lg">
              <PackageCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-[#1E293B]">
            {totalBarang}{" "}
            <span className="text-sm font-normal text-[#64748B]">SKU</span>
          </div>
          <p className="text-xs text-[#64748B] font-medium mt-1">
            Tersimpan di Master Persediaan TERATUR
          </p>
        </Card>
      </div>

      {/* AI Smart Insight Banner */}
      <div className="bg-gradient-to-r from-[#1E293B] via-[#0F172A] to-[#337DBC] text-white p-5 rounded-2xl shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-slate-700">
        <div className="flex items-start gap-3">
          <div className="p-2.5 bg-white/10 backdrop-blur-md rounded-xl text-[#84C163] shrink-0 border border-white/10">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-sm text-[#84C163] uppercase tracking-wide">
                Analisis AI Teratur
              </span>
              <span className="bg-[#84C163]/20 text-[#84C163] text-[10px] font-bold px-2 py-0.5 rounded-full border border-[#84C163]/30">
                Real-Time Restock Alert
              </span>
            </div>
            <p className="text-sm font-medium mt-1 leading-relaxed text-slate-200">
              Perhatian:{" "}
              <strong className="text-white">Susu UHT Full Cream (1L)</strong>{" "}
              dan <strong className="text-white">Sedotan Bio-Plastic</strong>{" "}
              diperkirakan akan{" "}
              <span className="text-[#FF8A8A] font-bold">
                habis dalam 1 hari
              </span>{" "}
              berdasarkan kecepatan transaksi saat ini. Segera pesan ke
              supplier!
            </p>
          </div>
        </div>

        <Button
          type="primary"
          style={{ backgroundColor: "#84C163", borderColor: "#84C163" }}
          className="rounded-xl font-bold shrink-0 flex items-center gap-2 text-slate-900 hover:!bg-[#75b254]"
          onClick={() => setActiveTab("reorder")}
        >
          Lihat Daftar Re-Order <ChevronRight className="w-4 h-4" />
        </Button>
      </div>

      {/* Filter and Tab Options */}
      <div className="bg-white p-5 rounded-2xl border border-[#E9EDF3] shadow-sm space-y-4">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab("semua")}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition ${
                activeTab === "semua"
                  ? "bg-[#337DBC] text-white shadow-sm"
                  : "bg-slate-100 text-[#64748B] hover:bg-slate-200"
              }`}
            >
              Semua Persediaan ({items.length})
            </button>

            <button
              onClick={() => setActiveTab("reorder")}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-1.5 ${
                activeTab === "reorder"
                  ? "bg-[#EA580C] text-white shadow-sm"
                  : "bg-orange-50 text-[#EA580C] hover:bg-orange-100"
              }`}
            >
              <ShoppingCart className="w-3.5 h-3.5" /> Recommended Re-Order (
              {barangPerluReorder})
            </button>
          </div>

          <div className="text-xs text-[#94A3B8] font-medium">
            Menampilkan{" "}
            <span className="font-bold text-[#1E293B]">
              {filteredData.length}
            </span>{" "}
            dari {items.length} item
          </div>
        </div>

        {/* Filters Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Input
            prefix={<Search className="w-4 h-4 text-[#94A3B8]" />}
            placeholder="Cari nama barang, kode SKU, atau supplier..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-xl border-[#E9EDF3]"
            allowClear
          />

          <Select
            value={selectedKategori}
            onChange={(val) => setSelectedKategori(val)}
            className="w-full rounded-xl"
            options={[
              { value: "All", label: "Semua Kategori" },
              { value: "Bahan Baku", label: "Bahan Baku" },
              { value: "Bahan Tambahan", label: "Bahan Tambahan" },
              { value: "Kemasan", label: "Kemasan & Packaging" },
            ]}
          />

          <Select
            value={selectedStatus}
            onChange={(val) => setSelectedStatus(val)}
            className="w-full rounded-xl"
            options={[
              { value: "All", label: "Semua Status Stok" },
              { value: "Aman", label: "🟢 Stok Aman" },
              { value: "Menipis", label: "🟡 Stok Menipis" },
              { value: "Kritis", label: "🔴 Stok Kritis" },
              { value: "Overstock", label: "🔵 Overstock" },
            ]}
          />
        </div>

        {/* Main Stock Report Table */}
        <Table
          dataSource={filteredData}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 10, showSizeChanger: true }}
          className="border border-[#E9EDF3] rounded-xl overflow-hidden"
          scroll={{ x: 800 }}
        />
      </div>

      {/* Modal Ekspor Laporan Stok */}
      <ExportReportModal
        open={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        reportTitle="Laporan Persediaan Stok & Reorder Point"
        defaultFormat={exportFormat}
        totalRows={filteredData.length}
      />
    </div>
  );
};

const LaporanStokPage: React.FC = () => (
  <DashboardLayout>
    <LaporanStokContent />
  </DashboardLayout>
);

export default LaporanStokPage;
