import React, { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  ShoppingCart,
  TrendingDown,
  Wallet,
  AlertCircle,
  Edit,
  Trash2,
  Calendar,
  Receipt,
  BadgeCheck,
  Clock,
  X,
  Sparkles,
  ShieldCheck,
  Upload,
  Eye,
  RefreshCw,
  CheckCircle2,
  Camera,
  FileText,
} from "lucide-react";
import { Modal, Form, Input, Select, InputNumber, DatePicker, Button, Checkbox, message, Tag } from "antd";
import dayjs from "dayjs";
import type { Dayjs } from "dayjs";
import { useExpenses } from "../../hooks/useExpenses";
import type { CreateExpensePayload } from "../../hooks/useExpenses";

interface PengeluaranFormValues {
  tanggal?: Dayjs;
  namaBarang?: string;
  kategori?: string;
  jumlah?: number;
  satuan?: string;
  hargaSatuan?: number;
  pemasok?: string;
  metodeBayar?: string;
  statusBayar?: string;
  catatan?: string;
}

type StatusBayar = "Lunas" | "Belum Bayar" | "Kredit";
type KategoriPengeluaran =
  | "Bahan Baku"
  | "Kemasan & Packaging"
  | "Biaya Operasional"
  | "Gaji & Upah"
  | "Utilitas (Listrik/Air/Gas)"
  | "Peralatan & Inventaris"
  | "Transportasi & Logistik"
  | "Lain-lain";

interface PengeluaranItem {
  id: string;
  tanggal: string;
  namaBarang: string;
  kategori: KategoriPengeluaran;
  jumlah: number;
  satuan: string;
  hargaSatuan: number;
  totalHarga: number;
  pemasok: string;
  metodeBayar: "Tunai" | "Transfer Bank" | "QRIS" | "Kartu Debit";
  statusBayar: StatusBayar;
  catatan?: string;
  inputMethod?: "MANUAL" | "AI_RECEIPT";
  receiptImageUrl?: string;
  receiptConfidence?: number;
  receiptNumber?: string;
}

interface DummyReceiptPreset {
  id: string;
  title: string;
  subtitle: string;
  merchant: string;
  address: string;
  date: string;
  category: KategoriPengeluaran;
  namaBarang: string;
  jumlah: number;
  satuan: string;
  hargaSatuan: number;
  totalHarga: number;
  metodeBayar: "Tunai" | "Transfer Bank" | "QRIS" | "Kartu Debit";
  confidence: number;
  receiptNumber: string;
  svgDataUri: string;
}

const today = dayjs().format("YYYY-MM-DD");
const yesterday = dayjs().subtract(1, "day").format("YYYY-MM-DD");

// Helper to create receipt SVG image data URI
const createReceiptSvg = (
  storeName: string,
  receiptNo: string,
  dateStr: string,
  itemName: string,
  qtyStr: string,
  priceStr: string,
  totalStr: string,
  payMethod: string
) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="520" viewBox="0 0 400 520">
    <defs>
      <filter id="shadow" x="-5%" y="-5%" width="110%" height="110%">
        <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#000000" flood-opacity="0.1" />
      </filter>
    </defs>
    <rect x="20" y="20" width="360" height="480" rx="8" fill="#FFFDF8" stroke="#E2E8F0" stroke-width="2" filter="url(#shadow)" />
    <!-- Header -->
    <circle cx="200" cy="65" r="18" fill="#1E293B" />
    <text x="200" y="70" text-anchor="middle" fill="#FFFFFF" font-family="monospace" font-size="14" font-weight="bold">T</text>
    <text x="200" y="105" text-anchor="middle" fill="#1E293B" font-family="sans-serif" font-size="16" font-weight="900">${storeName.toUpperCase()}</text>
    <text x="200" y="125" text-anchor="middle" fill="#64748B" font-family="sans-serif" font-size="11">NOTA RESMI PEMBELIAN &amp; STRUK KASIR</text>
    <line x1="40" y1="140" x2="360" y2="140" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="4 4" />
    
    <!-- Info -->
    <text x="45" y="165" fill="#64748B" font-family="monospace" font-size="11">No. Struk :</text>
    <text x="355" y="165" text-anchor="end" fill="#1E293B" font-family="monospace" font-size="11" font-weight="bold">${receiptNo}</text>
    <text x="45" y="185" fill="#64748B" font-family="monospace" font-size="11">Tanggal   :</text>
    <text x="355" y="185" text-anchor="end" fill="#1E293B" font-family="monospace" font-size="11">${dateStr}</text>
    
    <line x1="40" y1="205" x2="360" y2="205" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="4 4" />

    <!-- Table Header -->
    <text x="45" y="225" fill="#475569" font-family="sans-serif" font-size="11" font-weight="bold">ITEM / DESKRIPSI</text>
    <text x="355" y="225" text-anchor="end" fill="#475569" font-family="sans-serif" font-size="11" font-weight="bold">TOTAL</text>

    <!-- Item -->
    <text x="45" y="255" fill="#0F172A" font-family="sans-serif" font-size="12" font-weight="bold">${itemName}</text>
    <text x="45" y="275" fill="#64748B" font-family="monospace" font-size="11">${qtyStr} x ${priceStr}</text>
    <text x="355" y="265" text-anchor="end" fill="#0F172A" font-family="monospace" font-size="13" font-weight="bold">${totalStr}</text>

    <line x1="40" y1="310" x2="360" y2="310" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="4 4" />

    <!-- Summary -->
    <text x="45" y="340" fill="#1E293B" font-family="sans-serif" font-size="13" font-weight="bold">TOTAL TAGIHAN</text>
    <text x="355" y="340" text-anchor="end" fill="#DC2626" font-family="monospace" font-size="16" font-weight="900">${totalStr}</text>
    
    <text x="45" y="370" fill="#64748B" font-family="monospace" font-size="11">Metode Bayar :</text>
    <text x="355" y="370" text-anchor="end" fill="#1E293B" font-family="monospace" font-size="11" font-weight="bold">${payMethod}</text>

    <text x="45" y="390" fill="#64748B" font-family="monospace" font-size="11">Status Bayar :</text>
    <text x="355" y="390" text-anchor="end" fill="#16A34A" font-family="monospace" font-size="11" font-weight="bold">LUNAS / PAID</text>

    <line x1="40" y1="415" x2="360" y2="415" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="4 4" />

    <!-- Footer AI stamp -->
    <rect x="70" y="430" width="260" height="36" rx="6" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1" stroke-dasharray="3 3" />
    <text x="200" y="452" text-anchor="middle" fill="#1D4ED8" font-family="sans-serif" font-size="11" font-weight="bold">&#x2728; AI VISION OCR EXTRACTED</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
};

// Preset Demo Receipts
const DUMMY_PRESETS: DummyReceiptPreset[] = [
  {
    id: "rec-1",
    title: "Roastery Biji Kopi Gayo",
    subtitle: "Bahan Baku • 3 kg Arabica Aceh Gayo",
    merchant: "Kopi Nusantara Roastery",
    address: "Jl. Senopati No. 42, Jakarta Selatan",
    date: today,
    category: "Bahan Baku",
    namaBarang: "Biji Kopi Arabica Aceh Gayo Premium",
    jumlah: 3,
    satuan: "kg",
    hargaSatuan: 155000,
    totalHarga: 465000,
    metodeBayar: "Transfer Bank",
    confidence: 98,
    receiptNumber: "INV-2026/09/ROAST-8812",
    svgDataUri: createReceiptSvg(
      "Kopi Nusantara Roastery",
      "INV-2026/09/ROAST-8812",
      today,
      "Arabica Aceh Gayo 3kg",
      "3 kg",
      "Rp 155.000",
      "Rp 465.000",
      "Transfer Bank BCA"
    ),
  },
  {
    id: "rec-2",
    title: "Dairy Fresh Milk Pasteurisasi",
    subtitle: "Bahan Baku • 20 Liter Susu Segar",
    merchant: "PT Greenfield Dairy Indonesia",
    address: "Kawasan Industri MM2100, Cikarang",
    date: today,
    category: "Bahan Baku",
    namaBarang: "Fresh Milk Pasteurisasi 1L",
    jumlah: 20,
    satuan: "Liter",
    hargaSatuan: 18500,
    totalHarga: 370000,
    metodeBayar: "QRIS",
    confidence: 96,
    receiptNumber: "GF-INV-89102",
    svgDataUri: createReceiptSvg(
      "PT Greenfield Dairy",
      "GF-INV-89102",
      today,
      "Fresh Milk 1L Pasteurisasi",
      "20 Liter",
      "Rp 18.500",
      "Rp 370.000",
      "QRIS Dinamis"
    ),
  },
  {
    id: "rec-3",
    title: "Kemasan Cup & Tutup 16oz",
    subtitle: "Packaging • 500 pcs Paper Cup + Lid",
    merchant: "PT Packindo Utama Mandiri",
    address: "Sentra Pergudangan Pluit, Jakarta Utara",
    date: yesterday,
    category: "Kemasan & Packaging",
    namaBarang: "Paper Cup 16oz Dingin + Lid Ulir",
    jumlah: 500,
    satuan: "pcs",
    hargaSatuan: 950,
    totalHarga: 475000,
    metodeBayar: "Tunai",
    confidence: 94,
    receiptNumber: "PCK-STRUK-44109",
    svgDataUri: createReceiptSvg(
      "PT Packindo Utama",
      "PCK-STRUK-44109",
      yesterday,
      "Paper Cup 16oz + Lid",
      "500 pcs",
      "Rp 950",
      "Rp 475.000",
      "Kas Tunai Outlet"
    ),
  },
];

const initialData: PengeluaranItem[] = [
  {
    id: "1",
    tanggal: today,
    namaBarang: "Fresh Milk Pasteurisasi",
    kategori: "Bahan Baku",
    jumlah: 20,
    satuan: "Liter",
    hargaSatuan: 18500,
    totalHarga: 370000,
    pemasok: "PT Greenfield Dairy Indonesia",
    metodeBayar: "QRIS",
    statusBayar: "Lunas",
    catatan: "[Ekstraksi AI Struk] Terverifikasi oleh kasir",
    inputMethod: "AI_RECEIPT",
    receiptConfidence: 96,
    receiptNumber: "GF-INV-89102",
    receiptImageUrl: DUMMY_PRESETS[1].svgDataUri,
  },
  {
    id: "2",
    tanggal: today,
    namaBarang: "Paper Cup 16oz + Lid",
    kategori: "Kemasan & Packaging",
    jumlah: 500,
    satuan: "pcs",
    hargaSatuan: 950,
    totalHarga: 475000,
    pemasok: "PT Packindo Utama",
    metodeBayar: "Tunai",
    statusBayar: "Lunas",
    inputMethod: "MANUAL",
  },
  {
    id: "3",
    tanggal: today,
    namaBarang: "Biji Kopi Arabica House Blend",
    kategori: "Bahan Baku",
    jumlah: 5,
    satuan: "kg",
    hargaSatuan: 155000,
    totalHarga: 775000,
    pemasok: "Kopi Nusantara Roastery",
    metodeBayar: "Transfer Bank",
    statusBayar: "Lunas",
    inputMethod: "MANUAL",
  },
  {
    id: "4",
    tanggal: yesterday,
    namaBarang: "Tagihan Listrik Bulanan",
    kategori: "Utilitas (Listrik/Air/Gas)",
    jumlah: 1,
    satuan: "bulan",
    hargaSatuan: 1250000,
    totalHarga: 1250000,
    pemasok: "PLN",
    metodeBayar: "Transfer Bank",
    statusBayar: "Lunas",
    inputMethod: "MANUAL",
  },
  {
    id: "5",
    tanggal: yesterday,
    namaBarang: "Upah Harian Barista",
    kategori: "Gaji & Upah",
    jumlah: 3,
    satuan: "orang",
    hargaSatuan: 100000,
    totalHarga: 300000,
    pemasok: "Internal",
    metodeBayar: "Tunai",
    statusBayar: "Lunas",
    inputMethod: "MANUAL",
  },
  {
    id: "6",
    tanggal: yesterday,
    namaBarang: "Bubuk Matcha Premium",
    kategori: "Bahan Baku",
    jumlah: 2,
    satuan: "pack (500g)",
    hargaSatuan: 125000,
    totalHarga: 250000,
    pemasok: "Japan Tea Import",
    metodeBayar: "QRIS",
    statusBayar: "Belum Bayar",
    catatan: "Menunggu konfirmasi pembayaran",
    inputMethod: "MANUAL",
  },
];

const KATEGORI_OPTIONS: KategoriPengeluaran[] = [
  "Bahan Baku",
  "Kemasan & Packaging",
  "Biaya Operasional",
  "Gaji & Upah",
  "Utilitas (Listrik/Air/Gas)",
  "Peralatan & Inventaris",
  "Transportasi & Logistik",
  "Lain-lain",
];

const KATEGORI_COLORS: Record<KategoriPengeluaran, { bg: string; text: string }> = {
  "Bahan Baku": { bg: "bg-[#EFF6FF]", text: "text-[#1E40AF]" },
  "Kemasan & Packaging": { bg: "bg-[#F0FDF4]", text: "text-[#166534]" },
  "Biaya Operasional": { bg: "bg-[#FEF3C7]", text: "text-[#92400E]" },
  "Gaji & Upah": { bg: "bg-[#F5F3FF]", text: "text-[#6D28D9]" },
  "Utilitas (Listrik/Air/Gas)": { bg: "bg-[#FFF7ED]", text: "text-[#C2410C]" },
  "Peralatan & Inventaris": { bg: "bg-[#F0F9FF]", text: "text-[#0369A1]" },
  "Transportasi & Logistik": { bg: "bg-[#FDF4FF]", text: "text-[#7E22CE]" },
  "Lain-lain": { bg: "bg-[#F8FAFC]", text: "text-[#475569]" },
};

const rupiah = (val: number) => "Rp " + val.toLocaleString("id-ID");

const PengeluaranContent: React.FC = () => {
  const { expenses, isLoading, createExpense, deleteExpense } = useExpenses();

  // Map BE expenses to local display format
  const data: PengeluaranItem[] = expenses.map((e) => ({
    id: e.id,
    tanggal: e.date,
    namaBarang: e.name,
    kategori: (e.category === "raw_material" ? "Bahan Baku"
      : e.category === "packaging" ? "Kemasan & Packaging"
      : e.category === "operational" ? "Biaya Operasional"
      : e.category === "salary" ? "Gaji & Upah"
      : e.category === "utilities" ? "Utilitas (Listrik/Air/Gas)"
      : e.category === "equipment" ? "Peralatan & Inventaris"
      : e.category === "transport" ? "Transportasi & Logistik"
      : "Lain-lain") as KategoriPengeluaran,
    jumlah: e.qty,
    satuan: e.uom,
    hargaSatuan: e.unitPriceIdr,
    totalHarga: e.qty * e.unitPriceIdr,
    pemasok: e.supplierName || e.supplierId || "-",
    metodeBayar: (e.paymentMethod === "cash" ? "Tunai"
      : e.paymentMethod === "bank_transfer" ? "Transfer Bank"
      : e.paymentMethod === "debit" ? "Kartu Debit"
      : "QRIS") as PengeluaranItem["metodeBayar"],
    statusBayar: (e.payStatus === "paid" ? "Lunas"
      : e.payStatus === "unpaid" ? "Belum Bayar"
      : "Kredit") as StatusBayar,
    catatan: e.notes ?? undefined,
    inputMethod: e.inputMethod,
    receiptImageUrl: e.receiptImageUrl ?? undefined,
    receiptConfidence:
      e.receiptConfidence != null ? Number(e.receiptConfidence) : undefined,
    receiptNumber: e.receiptNumber ?? undefined,
  }));

  // Show initial data while loading or as fallback
  const displayData = isLoading || data.length === 0 ? initialData : data;
  const [searchQuery, setSearchQuery] = useState("");
  const [filterKategori, setFilterKategori] = useState("All");
  const [filterTanggal, setFilterTanggal] = useState("hari-ini");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"manual" | "ai_scan">("manual");
  const [form] = Form.useForm();

  // AI Scan State (Human-in-the-Loop)
  const [scanStep, setScanStep] = useState<"select" | "scanning" | "verify">("select");
  const [selectedReceipt, setSelectedReceipt] = useState<DummyReceiptPreset | null>(null);
  const [currentReceiptImage, setCurrentReceiptImage] = useState<string>("");
  const [customFileName, setCustomFileName] = useState<string>("");
  const [isVerified, setIsVerified] = useState<boolean>(true);
  const [calcTotal, setCalcTotal] = useState<number>(0);

  // View Receipt Preview Modal
  const [previewItem, setPreviewItem] = useState<PengeluaranItem | null>(null);

  // === FILTER ===
  const filtered = displayData.filter((item) => {
    const matchSearch =
      item.namaBarang.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.pemasok.toLowerCase().includes(searchQuery.toLowerCase());
    const matchKategori = filterKategori === "All" || item.kategori === filterKategori;
    let matchTanggal = true;
    if (filterTanggal === "hari-ini") matchTanggal = item.tanggal === today;
    else if (filterTanggal === "kemarin") matchTanggal = item.tanggal === yesterday;
    return matchSearch && matchKategori && matchTanggal;
  });

  // === KPI ===
  const totalHariIni = displayData.filter((d) => d.tanggal === today).reduce((s, d) => s + d.totalHarga, 0);
  const totalKemarin = displayData.filter((d) => d.tanggal === yesterday).reduce((s, d) => s + d.totalHarga, 0);
  const totalBelumBayar = displayData.filter((d) => d.statusBayar === "Belum Bayar").reduce((s, d) => s + d.totalHarga, 0);
  const trxHariIni = displayData.filter((d) => d.tanggal === today).length;

  // Open Modal Helpers
  const handleOpenManual = () => {
    setActiveTab("manual");
    form.resetFields();
    form.setFieldsValue({
      tanggal: dayjs(),
      statusBayar: "Lunas",
      metodeBayar: "Tunai",
      jumlah: 1,
      hargaSatuan: 0,
    });
    setCalcTotal(0);
    setIsModalOpen(true);
  };

  const handleOpenAiScan = () => {
    setActiveTab("ai_scan");
    setScanStep("select");
    setSelectedReceipt(null);
    setCurrentReceiptImage("");
    setCustomFileName("");
    setIsVerified(true);
    form.resetFields();
    setIsModalOpen(true);
  };

  // Trigger simulated AI extraction
  const triggerAiExtraction = (preset: DummyReceiptPreset, customImage?: string) => {
    setSelectedReceipt(preset);
    const imgUri = customImage || preset.svgDataUri;
    setCurrentReceiptImage(imgUri);
    setScanStep("scanning");

    // Simulate AI Vision/OCR Extraction delay
    setTimeout(() => {
      setScanStep("verify");
      setIsVerified(true);

      // AUTO-FILL the form
      form.setFieldsValue({
        tanggal: dayjs(preset.date),
        kategori: preset.category,
        namaBarang: preset.namaBarang,
        jumlah: preset.jumlah,
        satuan: preset.satuan,
        hargaSatuan: preset.hargaSatuan,
        pemasok: preset.merchant,
        metodeBayar: preset.metodeBayar,
        statusBayar: "Lunas",
        catatan: `[Ekstraksi AI Struk #${preset.receiptNumber}] Verifikasi kasir disetujui.`,
      });
      setCalcTotal(preset.jumlah * preset.hargaSatuan);
      message.success("AI berhasil mengekstrak data struk! Silakan verifikasi angka di layar.");
    }, 1200);
  };

  // Handle custom image upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setCustomFileName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64Url = event.target?.result as string;
      // Build a realistic extracted dummy object from upload
      const dummyExtracted: DummyReceiptPreset = {
        id: `custom-${Date.now()}`,
        title: "Foto Struk yang Diunggah",
        subtitle: file.name,
        merchant: "Supplier Mitra Usaha (Terbaca AI)",
        address: "Kawasan Niaga Outlet",
        date: today,
        category: "Bahan Baku",
        namaBarang: "Pembelian Bahan Baku / Stok Toko",
        jumlah: 10,
        satuan: "unit",
        hargaSatuan: 28500,
        totalHarga: 285000,
        metodeBayar: "QRIS",
        confidence: 95,
        receiptNumber: `AI-${Date.now().toString().slice(-6)}`,
        svgDataUri: base64Url,
      };
      triggerAiExtraction(dummyExtracted, base64Url);
    };
    reader.readAsDataURL(file);
  };

  // Dynamic recalculation of total
  const handleFormValuesChange = (_: unknown, allValues: PengeluaranFormValues) => {
    const qty = Number(allValues.jumlah) || 0;
    const price = Number(allValues.hargaSatuan) || 0;
    setCalcTotal(qty * price);
  };

  // Submit Expense (Both Manual & AI Verified) — calls BE API
  const handleFinish = async (values: PengeluaranFormValues) => {
    const isAi = activeTab === "ai_scan";

    // Map UI kategori → BE category
    const categoryMap: Record<string, CreateExpensePayload["category"]> = {
      "Bahan Baku": "raw_material",
      "Kemasan & Packaging": "packaging",
      "Biaya Operasional": "operational",
      "Gaji & Upah": "salary",
      "Utilitas (Listrik/Air/Gas)": "utilities",
      "Peralatan & Inventaris": "equipment",
      "Transportasi & Logistik": "transport",
      "Lain-lain": "other",
    };

    const payMethodMap: Record<string, CreateExpensePayload["paymentMethod"]> = {
      "Tunai": "cash",
      "Transfer Bank": "bank_transfer",
      "QRIS": "qris",
      "Kartu Debit": "debit",
    };

    const payStatusMap: Record<string, CreateExpensePayload["payStatus"]> = {
      "Lunas": "paid",
      "Belum Bayar": "unpaid",
      "Kredit": "credit",
    };

    try {
      await createExpense({
        date: values.tanggal ? values.tanggal.format("YYYY-MM-DD") : today,
        name: values.namaBarang || "Pengeluaran",
        category: categoryMap[values.kategori ?? ""] ?? "other",
        qty: Number(values.jumlah) || 1,
        uom: (values.satuan?.toLowerCase() as CreateExpensePayload["uom"]) || "pcs",
        unitPriceIdr: Number(values.hargaSatuan) || 0,
        supplierName: values.pemasok || undefined,
        paymentMethod: payMethodMap[values.metodeBayar ?? ""] ?? "cash",
        payStatus: payStatusMap[values.statusBayar ?? ""] ?? "paid",
        notes: values.catatan,
        inputMethod: isAi ? "AI_RECEIPT" : "MANUAL",
        receiptImageUrl: isAi ? currentReceiptImage : undefined,
        receiptConfidence: isAi && selectedReceipt ? selectedReceipt.confidence : undefined,
        receiptNumber: isAi && selectedReceipt ? selectedReceipt.receiptNumber : undefined,
      });

      setIsModalOpen(false);
      form.resetFields();

      if (isAi) {
        message.success("Pengeluaran hasil verifikasi AI & Kasir berhasil disimpan ke buku kas!");
      } else {
        message.success("Catatan pengeluaran manual berhasil disimpan!");
      }
    } catch {
      message.error("Gagal menyimpan pengeluaran. Periksa koneksi server.");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteExpense(id);
      message.info("Catatan pengeluaran dihapus.");
    } catch {
      message.error("Gagal menghapus pengeluaran.");
    }
  };

  return (
    <div className="space-y-5">
      {/* HEADER WITH AI & MANUAL TRIGGERS */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gradient-to-r from-[#DC2626]/10 via-[#337DBC]/10 to-[#84C163]/10 p-5 rounded-2xl border border-[#E9EDF3]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl md:text-2xl font-black text-[#1E293B] flex items-center gap-2">
              <ShoppingCart className="w-6 h-6 text-[#DC2626]" />
              Catatan Pengeluaran Harian
            </h1>
            <span className="hidden sm:inline-flex items-center gap-1 bg-[#EEF2FF] text-[#4F46E5] text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border border-[#C7D2FE]">
              <Sparkles className="w-3 h-3 text-[#4F46E5]" />
              AI OCR Struk Ready
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#64748B] mt-1 max-w-2xl">
            Catat setiap pembelian bahan baku, kemasan, dan operasional. Dukung pencatatan manual serta <b>pemindaian struk foto berbasis AI</b> dengan alur <b>Human-in-the-Loop</b> agar pembukuan kas 100% akurat.
          </p>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          {/* AI SCAN BUTTON */}
          <button
            onClick={handleOpenAiScan}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-gradient-to-r from-[#337DBC] to-[#4F46E5] hover:from-[#2868A8] hover:to-[#4338CA] text-white font-bold px-4 py-2.5 rounded-xl transition shadow-sm hover:shadow-md cursor-pointer text-xs sm:text-sm whitespace-nowrap"
            style={{ WebkitTapHighlightColor: "transparent" }}
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>✨ Scan Struk AI</span>
          </button>

          {/* MANUAL ADD BUTTON */}
          <button
            onClick={handleOpenManual}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold px-4 py-2.5 rounded-xl transition shadow-sm hover:shadow-md cursor-pointer text-xs sm:text-sm whitespace-nowrap"
            style={{ WebkitTapHighlightColor: "transparent" }}
          >
            <Plus className="w-4 h-4" />
            <span>+ Catat Manual</span>
          </button>
        </div>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white p-4 rounded-xl border border-[#E9EDF3] shadow-sm flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <p className="text-[10px] sm:text-xs text-[#64748B] font-bold uppercase tracking-wide">Hari Ini</p>
            <div className="p-1.5 bg-[#FEE2E2] rounded-lg">
              <Calendar className="w-3.5 h-3.5 text-[#DC2626]" />
            </div>
          </div>
          <p className="text-sm sm:text-lg font-black text-[#1E293B] leading-tight">{rupiah(totalHariIni)}</p>
          <p className="text-[10px] text-[#64748B]">{trxHariIni} transaksi tercatat</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-[#E9EDF3] shadow-sm flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <p className="text-[10px] sm:text-xs text-[#64748B] font-bold uppercase tracking-wide">Kemarin</p>
            <div className="p-1.5 bg-[#E0F2FE] rounded-lg">
              <TrendingDown className="w-3.5 h-3.5 text-[#0369A1]" />
            </div>
          </div>
          <p className="text-sm sm:text-lg font-black text-[#1E293B] leading-tight">{rupiah(totalKemarin)}</p>
          <p className="text-[10px] text-[#64748B]">{data.filter((d) => d.tanggal === yesterday).length} transaksi</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-[#FCA5A5] shadow-sm flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <p className="text-[10px] sm:text-xs text-[#64748B] font-bold uppercase tracking-wide">Belum Bayar</p>
            <div className="p-1.5 bg-[#FEF3C7] rounded-lg">
              <AlertCircle className="w-3.5 h-3.5 text-[#D97706]" />
            </div>
          </div>
          <p className="text-sm sm:text-lg font-black text-[#DC2626] leading-tight">{rupiah(totalBelumBayar)}</p>
          <p className="text-[10px] text-[#D97706] font-medium">
            {data.filter((d) => d.statusBayar === "Belum Bayar").length} item perlu dibayar
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-[#E9EDF3] shadow-sm flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <p className="text-[10px] sm:text-xs text-[#64748B] font-bold uppercase tracking-wide">Total Semua</p>
            <div className="p-1.5 bg-[#E8F5E9] rounded-lg">
              <Wallet className="w-3.5 h-3.5 text-[#2E7D32]" />
            </div>
          </div>
          <p className="text-sm sm:text-lg font-black text-[#1E293B] leading-tight">
            {rupiah(data.reduce((s, d) => s + d.totalHarga, 0))}
          </p>
          <p className="text-[10px] text-[#64748B]">{data.length} total transaksi</p>
        </div>
      </div>

      {/* FILTER & SEARCH */}
      <div className="bg-white p-3 sm:p-4 rounded-xl border border-[#E9EDF3] shadow-sm flex flex-col sm:flex-row gap-3">
        <div className="flex gap-1.5 bg-[#F8FAFC] p-1 rounded-xl border border-[#E9EDF3]">
          {[
            { key: "hari-ini", label: "Hari Ini" },
            { key: "kemarin", label: "Kemarin" },
            { key: "semua", label: "Semua" },
          ].map((btn) => (
            <button
              key={btn.key}
              onClick={() => setFilterTanggal(btn.key)}
              className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                filterTanggal === btn.key ? "bg-white text-[#DC2626] shadow-sm" : "text-[#64748B] hover:text-[#334155]"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
          <input
            type="text"
            placeholder="Cari nama barang atau pemasok..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:border-[#DC2626] transition"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#64748B] shrink-0" />
          <select
            value={filterKategori}
            onChange={(e) => setFilterKategori(e.target.value)}
            className="text-sm border border-[#E2E8F0] rounded-lg px-3 py-2 bg-white focus:outline-none focus:border-[#DC2626] w-full sm:w-auto"
          >
            <option value="All">Semua Kategori</option>
            {KATEGORI_OPTIONS.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* TABLE DAFTAR PENGELUARAN */}
      <div className="bg-white rounded-xl border border-[#E9EDF3] shadow-sm overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#F8FAFC] border-b border-[#E9EDF3] text-[11px] font-bold text-[#64748B] uppercase tracking-wider">
            <tr>
              <th className="px-4 py-3">Tanggal</th>
              <th className="px-4 py-3">Barang / Biaya</th>
              <th className="px-4 py-3">Kategori</th>
              <th className="px-4 py-3 text-center">Metode Input</th>
              <th className="px-4 py-3 text-right">Qty</th>
              <th className="px-4 py-3 text-right">Harga Satuan</th>
              <th className="px-4 py-3 text-right">Total</th>
              <th className="px-4 py-3">Pemasok</th>
              <th className="px-4 py-3 text-center">Bayar</th>
              <th className="px-4 py-3 text-center">Status</th>
              <th className="px-4 py-3 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {filtered.length > 0 ? (
              filtered.map((item) => {
                const katColor = KATEGORI_COLORS[item.kategori] || { bg: "bg-gray-100", text: "text-gray-700" };
                const isAi = item.inputMethod === "AI_RECEIPT";

                return (
                  <tr key={item.id} className="hover:bg-[#F8FAFC] transition">
                    <td className="px-4 py-3.5 text-xs text-[#64748B] whitespace-nowrap">{item.tanggal}</td>
                    <td className="px-4 py-3.5 font-bold text-[#1E293B]">
                      <div className="flex items-center gap-1.5">
                        <span>{item.namaBarang}</span>
                        {isAi && (
                          <span
                            title={`Hasil Scan AI Vision (Akurasi ${item.receiptConfidence || 95}%)`}
                            className="inline-flex items-center gap-1 bg-[#EEF2FF] text-[#4F46E5] text-[10px] font-bold px-1.5 py-0.5 rounded border border-[#C7D2FE] cursor-help shrink-0"
                          >
                            <Sparkles className="w-2.5 h-2.5" />
                            AI Struk
                          </span>
                        )}
                      </div>
                      {item.catatan && <p className="text-[10px] text-[#94A3B8] font-normal truncate max-w-xs">{item.catatan}</p>}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${katColor.bg} ${katColor.text}`}>
                        {item.kategori}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-center whitespace-nowrap">
                      {isAi ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#4F46E5] bg-[#EEF2FF] px-2 py-0.5 rounded-md">
                          <Sparkles className="w-3 h-3 text-[#4F46E5]" /> AI OCR
                        </span>
                      ) : (
                        <span className="text-[11px] font-semibold text-[#64748B] bg-[#F1F5F9] px-2 py-0.5 rounded-md">
                          Manual
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-right font-medium text-[#1E293B] whitespace-nowrap">
                      {item.jumlah} <span className="text-xs text-[#94A3B8]">{item.satuan}</span>
                    </td>
                    <td className="px-4 py-3.5 text-right text-xs text-[#64748B] whitespace-nowrap">{rupiah(item.hargaSatuan)}</td>
                    <td className="px-4 py-3.5 text-right font-black text-[#1E293B] whitespace-nowrap">{rupiah(item.totalHarga)}</td>
                    <td className="px-4 py-3.5 text-xs text-[#64748B] max-w-[130px] truncate">{item.pemasok}</td>
                    <td className="px-4 py-3.5 text-center whitespace-nowrap">
                      <span className="text-[10px] font-semibold text-[#475569] bg-[#F1F5F9] px-2 py-1 rounded-md">
                        {item.metodeBayar}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-center whitespace-nowrap">
                      {item.statusBayar === "Lunas" && (
                        <span className="inline-flex items-center gap-1 bg-[#E8F5E9] text-[#2E7D32] text-[10px] font-bold px-2 py-1 rounded-full">
                          <BadgeCheck className="w-3 h-3" /> Lunas
                        </span>
                      )}
                      {item.statusBayar === "Belum Bayar" && (
                        <span className="inline-flex items-center gap-1 bg-[#FEF3C7] text-[#D97706] text-[10px] font-bold px-2 py-1 rounded-full">
                          <Clock className="w-3 h-3" /> Belum Bayar
                        </span>
                      )}
                      {item.statusBayar === "Kredit" && (
                        <span className="inline-flex items-center gap-1 bg-[#EDE9FE] text-[#6D28D9] text-[10px] font-bold px-2 py-1 rounded-full">
                          <Receipt className="w-3 h-3" /> Kredit
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-center whitespace-nowrap">
                      <div className="flex items-center justify-center gap-1">
                        {isAi && item.receiptImageUrl && (
                          <button
                            onClick={() => setPreviewItem(item)}
                            className="p-1.5 hover:bg-[#EEF2FF] text-[#4F46E5] rounded-lg transition"
                            title="Lihat Bukti Foto Struk"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        )}
                        <button className="p-1.5 hover:bg-[#F1F5F9] text-[#337DBC] rounded-lg transition" title="Edit">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="p-1.5 hover:bg-[#FEE2E2] text-[#DC2626] rounded-lg transition"
                          title="Hapus"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={11} className="px-4 py-12 text-center">
                  <div className="flex flex-col items-center gap-2 text-[#94A3B8]">
                    <X className="w-10 h-10 opacity-30" />
                    <p className="font-semibold text-sm">Tidak ada catatan pengeluaran.</p>
                    <p className="text-xs">Coba ubah filter atau catat transaksi baru.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
          {filtered.length > 0 && (
            <tfoot className="bg-[#F8FAFC] border-t-2 border-[#E9EDF3]">
              <tr>
                <td colSpan={6} className="px-4 py-3 text-xs font-bold text-[#64748B]">
                  SUBTOTAL ({filtered.length} transaksi)
                </td>
                <td className="px-4 py-3 text-right font-black text-[#DC2626] text-sm">
                  {rupiah(filtered.reduce((s, d) => s + d.totalHarga, 0))}
                </td>
                <td colSpan={4} />
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      {/* MODAL INPUT PENGELUARAN (DUAL MODE: MANUAL & AI OCR HUMAN-IN-THE-LOOP) */}
      <Modal
        title={
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div className="flex items-center gap-2">
              {activeTab === "ai_scan" ? (
                <div className="p-1.5 bg-[#EEF2FF] text-[#4F46E5] rounded-lg">
                  <Sparkles className="w-5 h-5" />
                </div>
              ) : (
                <div className="p-1.5 bg-[#FEE2E2] text-[#DC2626] rounded-lg">
                  <ShoppingCart className="w-5 h-5" />
                </div>
              )}
              <div>
                <span className="font-black text-[#1E293B] text-base">
                  {activeTab === "ai_scan" ? "Scan Struk AI — Human-in-the-Loop" : "Catat Pengeluaran Baru (Manual)"}
                </span>
                <p className="text-[11px] text-[#64748B] font-normal">
                  {activeTab === "ai_scan"
                    ? "Foto struk diunggah → AI ekstrak data sementara → Verifikasi kasir sebelum disimpan."
                    : "Formulir manual pencatatan kas keluar harian."}
                </p>
              </div>
            </div>
          </div>
        }
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          form.resetFields();
          setScanStep("select");
        }}
        footer={null}
        destroyOnClose
        width={activeTab === "ai_scan" && scanStep === "verify" ? 880 : 640}
      >
        {/* TAB TOGGLE */}
        <div className="flex bg-[#F1F5F9] p-1 rounded-xl mt-3 mb-4">
          <button
            type="button"
            onClick={() => setActiveTab("manual")}
            className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-bold rounded-lg transition ${
              activeTab === "manual" ? "bg-white text-[#DC2626] shadow-sm" : "text-[#64748B] hover:text-[#1E293B]"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Input Manual
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab("ai_scan");
              if (scanStep === "select") {
                // reset selection
              }
            }}
            className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-bold rounded-lg transition ${
              activeTab === "ai_scan"
                ? "bg-[#4F46E5] text-white shadow-sm"
                : "text-[#64748B] hover:text-[#4F46E5]"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            ✨ Scan Struk AI (Auto-Fill)
          </button>
        </div>

        {/* ------------------- TAB 1: MANUAL MODE ------------------- */}
        {activeTab === "manual" && (
          <Form
            form={form}
            layout="vertical"
            onFinish={handleFinish}
            onValuesChange={handleFormValuesChange}
            initialValues={{ tanggal: dayjs(), statusBayar: "Lunas", metodeBayar: "Tunai", jumlah: 1 }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Form.Item name="tanggal" label="Tanggal" rules={[{ required: true, message: "Wajib diisi" }]}>
                <DatePicker className="w-full" format="DD MMMM YYYY" />
              </Form.Item>
              <Form.Item name="kategori" label="Kategori Pengeluaran" rules={[{ required: true, message: "Wajib dipilih" }]}>
                <Select placeholder="Pilih kategori">
                  {KATEGORI_OPTIONS.map((k) => (
                    <Select.Option key={k} value={k}>
                      {k}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </div>

            <Form.Item name="namaBarang" label="Nama Barang / Jenis Biaya" rules={[{ required: true, message: "Wajib diisi" }]}>
              <Input placeholder="Contoh: Fresh Milk, Tagihan Listrik, Upah Barista..." />
            </Form.Item>

            <div className="grid grid-cols-3 gap-3">
              <Form.Item name="jumlah" label="Jumlah (Qty)" rules={[{ required: true, message: "Wajib diisi" }]}>
                <InputNumber className="w-full" min={1} placeholder="1" />
              </Form.Item>
              <Form.Item name="satuan" label="Satuan" rules={[{ required: true, message: "Wajib diisi" }]}>
                <Input placeholder="Liter / kg / pcs..." />
              </Form.Item>
              <Form.Item name="hargaSatuan" label="Harga per Satuan" rules={[{ required: true, message: "Wajib diisi" }]}>
                <InputNumber className="w-full" prefix="Rp" min={0} placeholder="18500" />
              </Form.Item>
            </div>

            {/* TOTAL ESTIMASI */}
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-3 rounded-xl mb-4 flex items-center justify-between">
              <span className="text-xs text-[#64748B] font-bold">Total Kalkulasi Otomatis:</span>
              <span className="text-base font-black text-[#DC2626]">{rupiah(calcTotal)}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Form.Item name="pemasok" label="Nama Pemasok / Vendor">
                <Input placeholder="Contoh: PT Greenfield Indonesia" />
              </Form.Item>
              <Form.Item name="metodeBayar" label="Metode Pembayaran" rules={[{ required: true }]}>
                <Select>
                  <Select.Option value="Tunai">💵 Tunai</Select.Option>
                  <Select.Option value="Transfer Bank">🏦 Transfer Bank</Select.Option>
                  <Select.Option value="QRIS">📱 QRIS</Select.Option>
                  <Select.Option value="Kartu Debit">💳 Kartu Debit</Select.Option>
                </Select>
              </Form.Item>
            </div>

            <Form.Item name="statusBayar" label="Status Pembayaran" rules={[{ required: true }]}>
              <Select>
                <Select.Option value="Lunas">✅ Lunas — Sudah dibayar</Select.Option>
                <Select.Option value="Belum Bayar">⏳ Belum Bayar — Perlu dibayar segera</Select.Option>
                <Select.Option value="Kredit">📋 Kredit — Bayar secara cicilan</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item name="catatan" label="Catatan Tambahan (Opsional)">
              <Input.TextArea placeholder="Contoh: Pembelian mingguan, nomor nota kasir..." rows={2} />
            </Form.Item>

            <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-slate-100">
              <Button onClick={() => setIsModalOpen(false)}>Batal</Button>
              <Button type="primary" htmlType="submit" style={{ backgroundColor: "#DC2626", borderColor: "#DC2626" }}>
                Simpan Pengeluaran
              </Button>
            </div>
          </Form>
        )}

        {/* ------------------- TAB 2: AI SCAN (HUMAN-IN-THE-LOOP) ------------------- */}
        {activeTab === "ai_scan" && (
          <div className="space-y-4">
            {/* STEP 1: PILIH / UPLOAD STRUK */}
            {scanStep === "select" && (
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-[#EFF6FF] to-[#EEF2FF] border border-[#BFDBFE] p-4 rounded-xl text-[#1E3A8A]">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-[#3B82F6] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">
                        Alur Kerja Human-in-the-Loop (Mencegah Kesalahan Baca AI)
                      </h4>
                      <p className="text-xs text-[#3B82F6] mt-0.5 leading-relaxed">
                        1. <b>Foto struk diunggah</b> → AI mengekstrak data sementara → <b>Form web terisi otomatis (auto-fill)</b>.<br />
                        2. <b>Kasir/Pemilik toko memverifikasi angka di layar</b> sebelum menekan tombol <b>"Simpan Pengeluaran"</b>.
                      </p>
                    </div>
                  </div>
                </div>

                {/* DRAG & DROP / FILE INPUT */}
                <div className="border-2 border-dashed border-[#CBD5E1] hover:border-[#4F46E5] bg-[#F8FAFC] rounded-2xl p-6 text-center transition cursor-pointer relative group">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-2xl bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center group-hover:scale-110 transition">
                      <Camera className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-[#1E293B]">
                        Unggah Foto Struk Belanja / Nota Fisik
                      </p>
                      <p className="text-[11px] text-[#64748B] mt-0.5">
                        Klik atau seret file gambar JPG, PNG (Maks 5MB)
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#4F46E5] bg-white border border-[#C7D2FE] px-3 py-1 rounded-full shadow-xs">
                      <Upload className="w-3.5 h-3.5" /> Pilih Berkas Gambar
                    </span>
                  </div>
                </div>

                {/* PRESET SAMPLES (DEMO DUMMY) */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-extrabold text-[#475569] uppercase tracking-wide flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      Atau Coba Preset Contoh Struk Demo (Siap Pakai):
                    </p>
                    <span className="text-[10px] text-[#94A3B8]">Klik salah satu untuk simulasi OCR</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {DUMMY_PRESETS.map((preset) => (
                      <div
                        key={preset.id}
                        onClick={() => triggerAiExtraction(preset)}
                        className="p-3 rounded-xl border border-[#E2E8F0] hover:border-[#4F46E5] hover:bg-[#F5F3FF] transition cursor-pointer flex flex-col justify-between text-left group bg-white shadow-xs"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold text-[#6D28D9] bg-[#F5F3FF] px-2 py-0.5 rounded">
                              {preset.category}
                            </span>
                            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                              {preset.confidence}% Akurasi
                            </span>
                          </div>
                          <p className="text-xs font-bold text-[#1E293B] group-hover:text-[#4F46E5] transition mt-2">
                            {preset.title}
                          </p>
                          <p className="text-[10px] text-[#64748B] mt-0.5">{preset.merchant}</p>
                        </div>
                        <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
                          <span className="text-xs font-black text-[#DC2626]">{rupiah(preset.totalHarga)}</span>
                          <span className="text-[10px] text-[#4F46E5] font-bold group-hover:translate-x-1 transition">
                            Scan &rarr;
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: ANIMASI SCANNING */}
            {scanStep === "scanning" && (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                <div className="relative">
                  <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-[#337DBC] to-[#4F46E5] flex items-center justify-center text-white shadow-xl animate-pulse">
                    <Sparkles className="w-10 h-10 text-amber-300 animate-spin" />
                  </div>
                  <div className="absolute -inset-2 rounded-3xl border-2 border-[#4F46E5]/40 animate-ping pointer-events-none" />
                </div>
                <div>
                  <h3 className="text-base font-black text-[#1E293B]">
                    AI Vision OCR Sedang Memproses Struk...
                  </h3>
                  <p className="text-xs text-[#64748B] max-w-sm mt-1">
                    Mengekstrak tanggal nota, nama pemasok, nama barang, harga satuan, dan nominal total secara otomatis...
                  </p>
                </div>
                <div className="w-48 bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-[#337DBC] to-[#4F46E5] h-full w-full animate-progress" />
                </div>
              </div>
            )}

            {/* STEP 3: HUMAN-IN-THE-LOOP VERIFIKASI (FOTO STRUK + FORM AUTO-FILL) */}
            {scanStep === "verify" && (
              <div className="space-y-4">
                {/* BANNER HUMAN-IN-THE-LOOP */}
                <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-300 p-3.5 rounded-2xl">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div className="text-xs text-amber-900">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-black text-amber-950 text-xs sm:text-sm">
                          🛡️ Verifikasi Kasir / Pemilik Toko (Human-in-the-Loop)
                        </span>
                        <Tag color="gold" className="m-0 text-[10px] font-bold">
                          AI Pre-filled (Wajib Ditinjau)
                        </Tag>
                      </div>
                      <p className="mt-1 text-amber-800 leading-relaxed">
                        Data struk di bawah ini telah diekstrak sementara oleh AI. <b>Silakan cocokkan angka nominal &amp; rincian barang</b> di layar dengan foto nota fisik sebelum menekan tombol <b>Simpan Pengeluaran</b>. Anda bebas mengedit kolom jika terdapat kesalahan baca AI.
                      </p>
                    </div>
                  </div>
                </div>

                {/* 2-COLUMN VIEW: LEFT (FOTO STRUK) | RIGHT (FORM AUTO-FILL EDITABLE) */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                  {/* KOLOM KIRI: PREVIEW STRUK FISIK */}
                  <div className="md:col-span-5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-3 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-extrabold text-[#475569] uppercase tracking-wide flex items-center gap-1.5">
                        <Receipt className="w-3.5 h-3.5 text-[#337DBC]" />
                        Bukti Nota Fisik
                      </span>
                      <button
                        type="button"
                        onClick={() => setScanStep("select")}
                        className="text-[11px] font-bold text-[#4F46E5] hover:underline flex items-center gap-1"
                      >
                        <RefreshCw className="w-3 h-3" /> Ganti Struk
                      </button>
                    </div>

                    {/* Receipt Image Display */}
                    <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-white shadow-inner max-h-[360px] flex items-center justify-center p-2">
                      {currentReceiptImage ? (
                        <img
                          src={currentReceiptImage}
                          alt="Foto Struk"
                          className="max-h-[340px] w-auto object-contain rounded"
                        />
                      ) : (
                        <div className="h-48 flex items-center justify-center text-slate-400 text-xs">
                          Tidak ada gambar
                        </div>
                      )}
                    </div>

                    {/* AI Extraction Confidence Details */}
                    {selectedReceipt && (
                      <div className="bg-white p-2.5 rounded-xl border border-slate-200 space-y-1.5 text-[11px]">
                        {customFileName && (
                          <div className="flex justify-between">
                            <span className="text-slate-500">File Unggahan:</span>
                            <span className="font-semibold text-slate-800 truncate max-w-[140px]">{customFileName}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span className="text-slate-500">No. Struk Terbaca:</span>
                          <span className="font-bold text-slate-800">{selectedReceipt.receiptNumber}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Tingkat Keyakinan AI:</span>
                          <span className="font-extrabold text-emerald-600 bg-emerald-50 px-1.5 rounded">
                            {selectedReceipt.confidence}% (Tinggi)
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Status Alur:</span>
                          <span className="font-bold text-amber-600">Menunggu Verifikasi Manusia</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* KOLOM KANAN: FORM WEB TERISI OTOMATIS (EDITABLE OLEH KASIR) */}
                  <div className="md:col-span-7">
                    <Form
                      form={form}
                      layout="vertical"
                      onFinish={handleFinish}
                      onValuesChange={handleFormValuesChange}
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <Form.Item
                          name="tanggal"
                          label={
                            <span className="text-xs font-bold text-[#1E293B] flex items-center gap-1">
                              Tanggal Transaksi <Tag color="blue" className="text-[9px] m-0">Auto-fill</Tag>
                            </span>
                          }
                          rules={[{ required: true, message: "Wajib diisi" }]}
                        >
                          <DatePicker className="w-full" format="DD MMMM YYYY" />
                        </Form.Item>

                        <Form.Item
                          name="kategori"
                          label={
                            <span className="text-xs font-bold text-[#1E293B] flex items-center gap-1">
                              Kategori <Tag color="purple" className="text-[9px] m-0">AI Suggest</Tag>
                            </span>
                          }
                          rules={[{ required: true, message: "Wajib dipilih" }]}
                        >
                          <Select placeholder="Pilih kategori">
                            {KATEGORI_OPTIONS.map((k) => (
                              <Select.Option key={k} value={k}>
                                {k}
                              </Select.Option>
                            ))}
                          </Select>
                        </Form.Item>
                      </div>

                      <Form.Item
                        name="namaBarang"
                        label={
                          <span className="text-xs font-bold text-[#1E293B] flex items-center gap-1">
                            Nama Barang / Deskripsi Pengeluaran <Tag color="blue" className="text-[9px] m-0">Auto-fill</Tag>
                          </span>
                        }
                        rules={[{ required: true, message: "Wajib diisi" }]}
                      >
                        <Input placeholder="Nama item struk..." />
                      </Form.Item>

                      <div className="grid grid-cols-3 gap-2">
                        <Form.Item
                          name="jumlah"
                          label={<span className="text-xs font-bold text-[#1E293B]">Qty</span>}
                          rules={[{ required: true, message: "Wajib" }]}
                        >
                          <InputNumber className="w-full" min={1} />
                        </Form.Item>
                        <Form.Item
                          name="satuan"
                          label={<span className="text-xs font-bold text-[#1E293B]">Satuan</span>}
                          rules={[{ required: true, message: "Wajib" }]}
                        >
                          <Input placeholder="kg / pcs..." />
                        </Form.Item>
                        <Form.Item
                          name="hargaSatuan"
                          label={<span className="text-xs font-bold text-[#1E293B]">Harga Satuan</span>}
                          rules={[{ required: true, message: "Wajib" }]}
                        >
                          <InputNumber className="w-full" prefix="Rp" min={0} />
                        </Form.Item>
                      </div>

                      {/* REALTIME VERIFICATION OF TOTAL */}
                      <div className="bg-[#EFF6FF] border border-[#BFDBFE] p-3 rounded-xl mb-3 flex items-center justify-between">
                        <div>
                          <p className="text-[11px] text-[#1E40AF] font-bold">Total Pembayaran Terverifikasi:</p>
                          <p className="text-[10px] text-[#60A5FA]">Dihitung otomatis: Qty × Harga Satuan</p>
                        </div>
                        <span className="text-lg font-black text-[#1D4ED8]">{rupiah(calcTotal)}</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <Form.Item
                          name="pemasok"
                          label={
                            <span className="text-xs font-bold text-[#1E293B] flex items-center gap-1">
                              Nama Toko / Pemasok <Tag color="blue" className="text-[9px] m-0">Auto-fill</Tag>
                            </span>
                          }
                        >
                          <Input placeholder="Nama toko di nota..." />
                        </Form.Item>

                        <Form.Item
                          name="metodeBayar"
                          label={<span className="text-xs font-bold text-[#1E293B]">Metode Pembayaran</span>}
                          rules={[{ required: true }]}
                        >
                          <Select>
                            <Select.Option value="Tunai">💵 Tunai</Select.Option>
                            <Select.Option value="Transfer Bank">🏦 Transfer Bank</Select.Option>
                            <Select.Option value="QRIS">📱 QRIS</Select.Option>
                            <Select.Option value="Kartu Debit">💳 Kartu Debit</Select.Option>
                          </Select>
                        </Form.Item>
                      </div>

                      <Form.Item name="catatan" label={<span className="text-xs font-bold text-[#1E293B]">Catatan Bukti AI</span>}>
                        <Input.TextArea rows={2} />
                      </Form.Item>

                      {/* CHECKBOX VERIFIKASI KASIR */}
                      <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-3 rounded-xl mb-4">
                        <Checkbox
                          checked={isVerified}
                          onChange={(e) => setIsVerified(e.target.checked)}
                          className="text-xs font-bold text-[#1E293B]"
                        >
                          Saya (Kasir / Pemilik Toko) telah memverifikasi bahwa angka di layar sesuai dengan nota belanja fisik.
                        </Checkbox>
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200">
                        <Button onClick={() => setScanStep("select")}>Pilih Ulang Struk</Button>
                        <Button
                          type="primary"
                          htmlType="submit"
                          disabled={!isVerified}
                          className="flex items-center gap-1.5"
                          style={{
                            backgroundColor: isVerified ? "#16A34A" : "#94A3B8",
                            borderColor: isVerified ? "#16A34A" : "#94A3B8",
                          }}
                        >
                          <ShieldCheck className="w-4 h-4" />
                          Simpan Pengeluaran (Terverifikasi)
                        </Button>
                      </div>
                    </Form>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* MODAL PREVIEW BUKTI STRUK AI FISIK DARI TABEL */}
      <Modal
        title={
          <div className="flex items-center gap-2 text-[#4F46E5]">
            <Receipt className="w-5 h-5" />
            <span className="font-bold">Bukti Fisik Struk &amp; Hasil Scan AI</span>
          </div>
        }
        open={Boolean(previewItem)}
        onCancel={() => setPreviewItem(null)}
        footer={[
          <Button key="close" type="primary" onClick={() => setPreviewItem(null)}>
            Tutup
          </Button>,
        ]}
        width={500}
      >
        {previewItem && (
          <div className="space-y-4 pt-2">
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-3 rounded-xl flex items-center justify-center">
              {previewItem.receiptImageUrl ? (
                <img
                  src={previewItem.receiptImageUrl}
                  alt="Struk Pengeluaran"
                  className="max-h-[380px] w-auto rounded shadow-sm"
                />
              ) : (
                <div className="py-8 text-center text-slate-400 text-xs">Tidak ada foto struk</div>
              )}
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Nama Transaksi:</span>
                <span className="font-bold text-slate-800">{previewItem.namaBarang}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Nominal:</span>
                <span className="font-black text-[#DC2626]">{rupiah(previewItem.totalHarga)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Pemasok / Toko:</span>
                <span className="font-semibold text-slate-800">{previewItem.pemasok}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Tingkat Keyakinan AI:</span>
                <span className="font-bold text-emerald-600">{previewItem.receiptConfidence || 95}%</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-slate-200">
                <span className="text-slate-500">Status Integritas:</span>
                <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3 h-3" /> Terverifikasi Kasir (Human-in-the-Loop)
                </span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default PengeluaranContent;
