import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Send,
  User,
  TrendingUp,
  Boxes,
  DollarSign,
  Copy,
  Check,
  Zap,
  RotateCcw,
  Paperclip,
  X,
  Image,
  FileText,
  Receipt,
  Sparkles,
  ShieldCheck,
  RefreshCw,
  BadgeCheck,
  Camera,
  Loader2,
  ChevronRight,
  ShoppingCart,
  BarChart2,
  History,
  Plus,
  Trash2,
  MessageSquare,
  Search,
  PanelLeftClose,
} from "lucide-react";
import { IloveTeraturLogo } from "../../../../assets";
import { useAi } from "../../../../hooks/useAi";

// ===================== TYPES =====================
type AttachmentType = "image" | "pdf" | "csv" | "receipt_scan";

interface Attachment {
  id: string;
  type: AttachmentType;
  name: string;
  preview?: string;
  size?: number;
  isScanning?: boolean;
  scanComplete?: boolean;
  extractedData?: ExtractedReceiptData;
}

interface ExtractedReceiptData {
  merchant: string;
  date: string;
  itemName: string;
  qty: number;
  satuan: string;
  hargaSatuan: number;
  total: number;
  metodeBayar: string;
  confidence: number;
  receiptNumber: string;
}

interface ChatMessage {
  id: string;
  sender: "ai" | "user";
  text: string;
  timestamp: string;
  suggestions?: string[];
  attachments?: Attachment[];
  isReceiptScan?: boolean;
  receiptData?: ExtractedReceiptData;
  receiptVerified?: boolean;
  receiptSaved?: boolean;
}

interface ChatSession {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessage[];
}

// ===================== HELPER =====================
const rupiah = (val: number) => "Rp " + val.toLocaleString("id-ID");
const now = () =>
  new Date().toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });

const FILE_SIZE_LIMIT_MB = 8;

const makeDemoReceiptSvg = (
  storeName: string,
  receiptNo: string,
  dateStr: string,
  itemName: string,
  qtyStr: string,
  priceStr: string,
  totalStr: string,
  payMethod: string,
) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="480" viewBox="0 0 380 480">
    <rect x="15" y="15" width="350" height="450" rx="8" fill="#FFFDF8" stroke="#E2E8F0" stroke-width="1.5"/>
    <circle cx="190" cy="58" r="16" fill="#1E293B"/>
    <text x="190" y="64" text-anchor="middle" fill="#FFF" font-family="monospace" font-size="13" font-weight="bold">T</text>
    <text x="190" y="94" text-anchor="middle" fill="#1E293B" font-family="sans-serif" font-size="14" font-weight="900">${storeName.toUpperCase()}</text>
    <text x="190" y="112" text-anchor="middle" fill="#64748B" font-family="sans-serif" font-size="10">BUKTI PEMBELIAN RESMI</text>
    <line x1="35" y1="126" x2="345" y2="126" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4 4"/>
    <text x="40" y="148" fill="#64748B" font-family="monospace" font-size="10">No. Struk :</text>
    <text x="340" y="148" text-anchor="end" fill="#1E293B" font-family="monospace" font-size="10" font-weight="bold">${receiptNo}</text>
    <text x="40" y="166" fill="#64748B" font-family="monospace" font-size="10">Tanggal   :</text>
    <text x="340" y="166" text-anchor="end" fill="#1E293B" font-family="monospace" font-size="10">${dateStr}</text>
    <line x1="35" y1="182" x2="345" y2="182" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4 4"/>
    <text x="40" y="202" fill="#475569" font-family="sans-serif" font-size="10" font-weight="bold">ITEM</text>
    <text x="340" y="202" text-anchor="end" fill="#475569" font-family="sans-serif" font-size="10" font-weight="bold">TOTAL</text>
    <text x="40" y="226" fill="#0F172A" font-family="sans-serif" font-size="12" font-weight="bold">${itemName}</text>
    <text x="40" y="244" fill="#64748B" font-family="monospace" font-size="10">${qtyStr} × ${priceStr}</text>
    <text x="340" y="235" text-anchor="end" fill="#0F172A" font-family="monospace" font-size="12" font-weight="bold">${totalStr}</text>
    <line x1="35" y1="268" x2="345" y2="268" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4 4"/>
    <text x="40" y="294" fill="#1E293B" font-family="sans-serif" font-size="12" font-weight="bold">TOTAL TAGIHAN</text>
    <text x="340" y="294" text-anchor="end" fill="#DC2626" font-family="monospace" font-size="14" font-weight="900">${totalStr}</text>
    <text x="40" y="318" fill="#64748B" font-family="monospace" font-size="10">Metode Bayar :</text>
    <text x="340" y="318" text-anchor="end" fill="#1E293B" font-family="monospace" font-size="10" font-weight="bold">${payMethod}</text>
    <text x="40" y="336" fill="#64748B" font-family="monospace" font-size="10">Status        :</text>
    <text x="340" y="336" text-anchor="end" fill="#16A34A" font-family="monospace" font-size="10" font-weight="bold">LUNAS / PAID</text>
    <line x1="35" y1="356" x2="345" y2="356" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4 4"/>
    <rect x="60" y="370" width="260" height="32" rx="6" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1" stroke-dasharray="3 3"/>
    <text x="190" y="390" text-anchor="middle" fill="#1D4ED8" font-family="sans-serif" font-size="10" font-weight="bold">✨ AI VISION OCR — TERATUR AI</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
};

// ===================== DEMO PRESET RECEIPTS =====================
const TODAY = new Date().toLocaleDateString("id-ID", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

const DEMO_RECEIPTS: ExtractedReceiptData[] = [
  {
    merchant: "Kopi Nusantara Roastery",
    date: TODAY,
    itemName: "Biji Kopi Arabica Aceh Gayo Premium",
    qty: 3,
    satuan: "kg",
    hargaSatuan: 155000,
    total: 465000,
    metodeBayar: "Transfer Bank BCA",
    confidence: 98,
    receiptNumber: "INV-2026/09/ROAST-8812",
  },
  {
    merchant: "PT Greenfield Dairy Indonesia",
    date: TODAY,
    itemName: "Fresh Milk Pasteurisasi 1L",
    qty: 20,
    satuan: "Liter",
    hargaSatuan: 18500,
    total: 370000,
    metodeBayar: "QRIS Dinamis",
    confidence: 96,
    receiptNumber: "GF-INV-89102",
  },
  {
    merchant: "PT Packindo Utama Mandiri",
    date: TODAY,
    itemName: "Paper Cup 16oz + Lid Ulir",
    qty: 500,
    satuan: "pcs",
    hargaSatuan: 950,
    total: 475000,
    metodeBayar: "Kas Tunai",
    confidence: 94,
    receiptNumber: "PCK-STRUK-44109",
  },
];

// ===================== QUICK PROMPTS =====================
const QUICK_PROMPTS = [
  {
    icon: <TrendingUp className="w-3.5 h-3.5 text-[#337DBC]" />,
    title: "Analisis Omset",
    prompt:
      "Bagaimana analisis omset toko saya hari ini dan apa menu terlaris yang perlu diperbanyak stoknya?",
  },
  {
    icon: <Boxes className="w-3.5 h-3.5 text-[#84C163]" />,
    title: "Stok Kritis",
    prompt:
      "Bahan baku apa saja yang stoknya mendekati kritis dan perlu reorder ke supplier hari ini?",
  },
  {
    icon: <DollarSign className="w-3.5 h-3.5 text-amber-500" />,
    title: "Efisiensi HPP",
    prompt:
      "Apakah ada pos pengeluaran operasional toko yang bisa diefisienkan bulan ini?",
  },
  {
    icon: <Zap className="w-3.5 h-3.5 text-purple-500" />,
    title: "Ide Bundling",
    prompt:
      "Berikan ide paket bundling menu kopi dan pastry untuk meningkatkan penjualan di jam sepi.",
  },
  {
    icon: <Receipt className="w-3.5 h-3.5 text-rose-500" />,
    title: "Scan Struk",
    prompt: "__SCAN_RECEIPT__",
  },
];

// ===================== INITIAL MESSAGES & DEFAULT HISTORY SESSIONS =====================
const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "msg-1",
    sender: "ai",
    text: "Halo! Saya **Asisten Keuangan AI TERATUR** 👋\n\nSaya siap membantu Anda:\n• 📊 Analisis omset & laporan kasir real-time\n• 📦 Pantau stok bahan baku & reorder otomatis\n• 💰 Hitung HPP & efisiensi biaya operasional\n• 📷 **Scan & catat struk belanja / nota fisik** lewat foto\n• 🎯 Rekomendasi promo & bundling menu\n\nCoba upload foto struk belanja via tombol 📎, atau tanyakan apa saja!",
    timestamp: now(),
    suggestions: [
      "Analisis Omset Hari Ini",
      "Cek Stok Kritis",
      "Scan Nota Pengeluaran",
    ],
  },
];

const DEFAULT_SESSIONS: ChatSession[] = [
  {
    id: "session-active",
    title: "Percakapan Utama AI",
    createdAt: "Hari ini",
    updatedAt: now(),
    messages: INITIAL_MESSAGES,
  },
  {
    id: "session-demo-1",
    title: "Analisis Omset Minggu Ini",
    createdAt: "Kemarin, 16:45",
    updatedAt: "Kemarin, 16:45",
    messages: [
      {
        id: "msg-d1-1",
        sender: "user",
        text: "Bagaimana analisis omset toko saya minggu ini dibanding minggu lalu?",
        timestamp: "16:44",
      },
      {
        id: "msg-d1-2",
        sender: "ai",
        text: "📈 **Performa Penjualan Mingguan:**\n• Total Omset: **Rp 10.395.000** (196 Transaksi)\n• Rata-rata Harian: **Rp 1.485.000** (+14.5% vs minggu lalu)\n• Peak Day: **Sabtu (Rp 2.450.000)**\n• Menu Terlaris: **Caramel Macchiato** (98 cup)\n• Gross Margin Rata-rata: **68.5%** (Sangat Sehat)\n\n💡 *Rekomendasi: Tambahkan persediaan Biji Kopi Gayo 5 kg sebelum akhir pekan untuk mengantisipasi lonjakan.*",
        timestamp: "16:45",
        suggestions: ["Cek Stok Kritis", "Ide Promo Bundling"],
      },
    ],
  },
  {
    id: "session-demo-2",
    title: "Restok Biji Kopi & Susu Segar",
    createdAt: "24 Sep 2026",
    updatedAt: "24 Sep 2026",
    messages: [
      {
        id: "msg-d2-1",
        sender: "user",
        text: "Bahan baku apa saja yang stoknya mendekati kritis?",
        timestamp: "10:12",
      },
      {
        id: "msg-d2-2",
        sender: "ai",
        text: "⚠️ **Alert Restok Bahan Baku (Just-In-Time):**\n1. **Biji Kopi House Blend Arabica**: Sisa 1.8 kg (Batas Aman 5.0 kg). Disarankan pesan **10 kg** ke *CV Java Coffee Roasters*.\n2. **Fresh Milk Pasteurisasi**: Sisa 6 Liter (Laju pakai 14L/hari). Disarankan restock **20 Liter** hari ini.\n3. **Paper Cup 16oz**: Sisa 85 Pcs.\n\n💡 *Bahan sirup dan pastry masih dalam kondisi aman.*",
        timestamp: "10:13",
        suggestions: ["Buat PO ke Supplier", "Analisis HPP"],
      },
    ],
  },
  {
    id: "session-demo-3",
    title: "Scan Struk Kopi Nusantara Roastery",
    createdAt: "22 Sep 2026",
    updatedAt: "22 Sep 2026",
    messages: [
      {
        id: "msg-d3-1",
        sender: "user",
        text: "📷 Saya upload foto struk: **struk-kopi-nusantara.png**",
        timestamp: "14:20",
      },
      {
        id: "msg-d3-2",
        sender: "ai",
        text: "✅ Struk berhasil dipindai oleh AI Vision OCR (Keyakinan: **98%**)\n\nData diekstrak: **Kopi Nusantara Roastery** - 3 kg Biji Kopi Arabica Aceh Gayo - **Rp 465.000** (Telah Terverifikasi Kasir)",
        timestamp: "14:21",
        isReceiptScan: true,
        receiptData: DEMO_RECEIPTS[0],
        receiptVerified: true,
        receiptSaved: true,
      },
    ],
  },
];

// ===================== AI RESPONSE LOGIC =====================
const generateAiResponse = (
  userText: string,
): { text: string; suggestions: string[] } => {
  const t = userText.toLowerCase();
  if (
    t.includes("stok") ||
    t.includes("reorder") ||
    t.includes("bahan") ||
    t.includes("kritis")
  ) {
    return {
      text: "⚠️ **Alert Restok Bahan Baku (Just-In-Time):**\n1. **Biji Kopi House Blend Arabica**: Sisa 1.8 kg (Batas Aman 5.0 kg). Estimasi habis dalam 1.5 hari. Disarankan pesan **10 kg** ke *CV Java Coffee Roasters*.\n2. **Fresh Milk Pasteurisasi**: Sisa 6 Liter (Laju pakai 14L/hari). Disarankan restock **20 Liter** hari ini.\n3. **Paper Cup 16oz**: Sisa 85 Pcs. Buat PO segera ke *Mitra Kemasan Utama*.\n\n💡 *Bahan sirup dan pastry masih dalam kondisi stok aman.*",
      suggestions: [
        "Lihat Menu Terlaris",
        "Efisiensi HPP",
        "Buat PO ke Supplier",
      ],
    };
  }
  if (
    t.includes("omset") ||
    t.includes("penjualan") ||
    t.includes("menu") ||
    t.includes("laris")
  ) {
    return {
      text: "📈 **Performa Penjualan & Menu Hari Ini:**\n• Total Omset: **Rp 1.485.000** (28 Transaksi)\n• Menu Paling Laris: **Caramel Macchiato** (14 cup) & **Es Kopi Susu Aren** (12 cup)\n• Metode Pembayaran: **QRIS (68%)** & **Tunai (32%)**\n• Gross Margin Rata-rata: **68.2%** (Sangat Sehat)\n\n💡 *Jam puncak pesanan kasir: 12:30 – 14:00 WIB.*",
      suggestions: [
        "Cek Stok Kritis",
        "Ide Promo Bundling",
        "Lihat Laporan Lengkap",
      ],
    };
  }
  if (
    t.includes("hpp") ||
    t.includes("efisien") ||
    t.includes("biaya") ||
    t.includes("operasional")
  ) {
    return {
      text: "💰 **Analisis HPP & Efisiensi Biaya Bulan Ini:**\n• HPP rata-rata semua produk: **31.8%** dari harga jual\n• Pos pengeluaran terbesar: Bahan Baku (58%), Packaging (18%), Utilitas (14%)\n• Potensi efisiensi: Negosiasi harga susu segar ke supplier alternatif → hemat **Rp 420.000/bulan**\n\n💡 *Review ulang resep minuman dengan HPP > 35% untuk menjaga margin tetap sehat.*",
      suggestions: [
        "Cek Stok Kritis",
        "Analisis Omset",
        "Scan Nota Pengeluaran",
      ],
    };
  }
  if (
    t.includes("promo") ||
    t.includes("bundle") ||
    t.includes("diskon") ||
    t.includes("bundling")
  ) {
    return {
      text: "🎁 **Rekomendasi Paket Bundling & Promo:**\n1. **Bundle Combo Semangat**: *Caramel Macchiato + Croissant Almond* seharga **Rp 48.000** (Hemat Rp 12.000, Margin tetap 62%).\n2. **Happy Hour 15:00–17:00**: Diskon 20% khusus member via WhatsApp broadcast.\n\n💡 *Potensi peningkatan AOV hingga +22% dengan strategi ini.*",
      suggestions: ["Lihat Menu Terlaris", "Analisis Omset", "Cek Stok Kritis"],
    };
  }
  if (
    t.includes("scan") ||
    t.includes("struk") ||
    t.includes("nota") ||
    t.includes("pengeluaran") ||
    t.includes("catat")
  ) {
    return {
      text: "📷 **Fitur Scan Struk AI — Siap Digunakan!**\n\nAnda bisa langsung **unggah foto nota/struk belanja** lewat tombol 📎 di kotak pesan di bawah, lalu AI akan:\n1. Mengekstrak data (nama toko, tanggal, item, harga, total)\n2. Menampilkan hasil untuk **Anda verifikasi terlebih dahulu**\n3. Menyimpan ke buku kas pengeluaran setelah konfirmasi\n\n💡 *Atau coba salah satu preset struk demo di bawah ini:*",
      suggestions: [
        "Upload Foto Struk Sekarang",
        "Lihat Contoh Struk Demo",
        "Cara Kerja AI OCR",
      ],
    };
  }
  return {
    text: "Saya telah memeriksa data integrasi POS kasir, HPP resep produk, dan master inventory. Semua sistem tersinkronisasi. Ada analisis data atau laporan spesifik yang ingin Anda tanyakan?\n\nAnda juga bisa **upload foto struk belanja** 📎 untuk mencatat pengeluaran secara otomatis.",
    suggestions: ["Analisis Omset", "Cek Stok Kritis", "Scan Nota Pengeluaran"],
  };
};

// ===================== SUB-COMPONENT: RECEIPT CARD =====================
interface ReceiptCardProps {
  receiptData: ExtractedReceiptData;
  previewImg?: string;
  messageId: string;
  onVerify: (msgId: string) => void;
  onReject: (msgId: string) => void;
  verified?: boolean;
  saved?: boolean;
}

const ReceiptVerifyCard: React.FC<ReceiptCardProps> = ({
  receiptData: r,
  previewImg,
  messageId,
  onVerify,
  onReject,
  verified,
  saved,
}) => {
  const [editTotal, setEditTotal] = useState(r.total);
  const [editItem, setEditItem] = useState(r.itemName);
  const [editMerchant, setEditMerchant] = useState(r.merchant);
  const [isChecked, setIsChecked] = useState(false);

  if (saved) {
    return (
      <div className="mt-3 border border-emerald-200 bg-emerald-50 rounded-2xl p-3 sm:p-3.5 flex items-center gap-3">
        <BadgeCheck className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-600 shrink-0" />
        <div>
          <p className="text-xs font-extrabold text-emerald-800">
            Pengeluaran Tersimpan ke Buku Kas ✅
          </p>
          <p className="text-[10px] sm:text-[11px] text-emerald-600 mt-0.5">
            {rupiah(r.total)} · {r.merchant} · Terverifikasi Kasir
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-3 border-2 border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl sm:rounded-2xl overflow-hidden shadow-sm">
      {/* Banner */}
      <div className="bg-amber-400/20 px-3 sm:px-3.5 py-2 flex items-center justify-between gap-2 border-b border-amber-300">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0" />
          <div className="min-w-0">
            <p className="text-[11px] sm:text-xs font-extrabold text-amber-950 truncate">
              🛡️ Verifikasi Human-in-the-Loop
            </p>
            <p className="text-[9px] sm:text-[10px] text-amber-700 leading-tight truncate sm:whitespace-normal">
              AI Pre-filled — Cocokkan nota fisik sebelum simpan
            </p>
          </div>
        </div>
        <span className="text-[9px] sm:text-[10px] font-bold bg-emerald-100 text-emerald-700 border border-emerald-200 px-1.5 py-0.5 rounded-full shrink-0">
          {r.confidence}% akurasi
        </span>
      </div>

      <div className="p-3 sm:p-3.5 flex flex-col md:flex-row gap-3 sm:gap-3.5">
        {/* Preview Struk */}
        <div className="w-full md:w-36 lg:w-40 shrink-0 flex flex-col items-center">
          {previewImg ? (
            <img
              src={previewImg}
              alt="Struk"
              className="w-full max-h-40 sm:max-h-48 md:max-h-52 rounded-xl border border-slate-200 shadow-xs object-contain bg-white"
            />
          ) : (
            <div className="w-full h-32 md:h-40 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-300">
              <Receipt className="w-8 h-8" />
            </div>
          )}
          <p className="text-[10px] text-slate-500 text-center mt-1.5 font-medium truncate w-full">
            No. {r.receiptNumber}
          </p>
        </div>

        {/* Form Editable */}
        <div className="flex-1 space-y-2 min-w-0">
          {/* Merchant */}
          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide flex items-center gap-1">
              Nama Toko / Pemasok{" "}
              <span className="bg-blue-100 text-blue-700 px-1 rounded text-[9px]">
                Auto-fill
              </span>
            </label>
            <input
              value={editMerchant}
              onChange={(e) => setEditMerchant(e.target.value)}
              className="w-full mt-0.5 text-xs font-semibold text-slate-800 bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-amber-400"
            />
          </div>

          {/* Item */}
          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide flex items-center gap-1">
              Nama Barang / Biaya{" "}
              <span className="bg-blue-100 text-blue-700 px-1 rounded text-[9px]">
                Auto-fill
              </span>
            </label>
            <input
              value={editItem}
              onChange={(e) => setEditItem(e.target.value)}
              className="w-full mt-0.5 text-xs font-semibold text-slate-800 bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-amber-400"
            />
          </div>

          {/* Detail Row */}
          <div className="grid grid-cols-2 xs:grid-cols-3 gap-1.5 sm:gap-2 text-[10px] sm:text-[11px]">
            <div className="bg-white rounded-lg p-2 border border-slate-200">
              <p className="text-slate-400 font-bold">Qty</p>
              <p className="font-extrabold text-slate-800 mt-0.5 truncate">
                {r.qty} {r.satuan}
              </p>
            </div>
            <div className="bg-white rounded-lg p-2 border border-slate-200">
              <p className="text-slate-400 font-bold">Harga Satuan</p>
              <p className="font-extrabold text-slate-800 mt-0.5 truncate">
                {rupiah(r.hargaSatuan)}
              </p>
            </div>
            <div className="col-span-2 xs:col-span-1 bg-white rounded-lg p-2 border border-slate-200">
              <p className="text-slate-400 font-bold">Metode Bayar</p>
              <p className="font-extrabold text-slate-800 mt-0.5 truncate">
                {r.metodeBayar}
              </p>
            </div>
          </div>

          {/* Total Editable */}
          <div className="bg-white border border-amber-300 rounded-xl p-2 sm:p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
            <div>
              <p className="text-[10px] font-bold text-slate-500">
                TOTAL TAGIHAN (Edit jika perlu)
              </p>
              <p className="text-[9px] sm:text-[10px] text-slate-400">
                Verifikasi nominal dengan nota fisik
              </p>
            </div>
            <input
              type="number"
              value={editTotal}
              onChange={(e) => setEditTotal(Number(e.target.value))}
              className="text-left sm:text-right text-base font-black text-rose-600 bg-transparent border-b-2 border-rose-300 focus:outline-none focus:border-rose-500 w-full sm:w-32"
            />
          </div>

          {/* Checkbox */}
          <label className="flex items-start gap-2 bg-white border border-slate-200 rounded-xl p-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={isChecked}
              onChange={(e) => setIsChecked(e.target.checked)}
              className="mt-0.5 w-3.5 h-3.5 accent-emerald-600 shrink-0"
            />
            <span className="text-[10px] sm:text-[11px] text-slate-700 font-semibold leading-snug">
              Saya (Kasir/Pemilik) telah memverifikasi angka di layar sesuai
              nota fisik
            </span>
          </label>

          {/* Actions */}
          {!verified && (
            <div className="flex flex-col xs:flex-row gap-2 pt-1">
              <button
                onClick={() => onReject(messageId)}
                className="w-full xs:flex-1 flex items-center justify-center gap-1.5 text-[11px] font-bold text-slate-600 bg-white border border-slate-300 hover:bg-slate-50 py-2.5 rounded-xl transition cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Scan Ulang
              </button>
              <button
                onClick={() => isChecked && onVerify(messageId)}
                disabled={!isChecked}
                className={`w-full xs:flex-1 flex items-center justify-center gap-1.5 text-[11px] font-bold py-2.5 rounded-xl transition ${
                  isChecked
                    ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm cursor-pointer"
                    : "bg-slate-100 text-slate-400 cursor-not-allowed"
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" /> Simpan ke Kas
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ===================== MAIN CHAT CONTENT =====================
const ChatAIContent: React.FC = () => {
  // Local storage persistence for chat sessions
  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    try {
      const saved = localStorage.getItem("teratur_chat_history_v1");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error("Gagal membaca history dari localStorage:", e);
    }
    return DEFAULT_SESSIONS;
  });

  const [activeSessionId, setActiveSessionId] = useState<string>(
    () => sessions[0]?.id || "session-active",
  );

  // Responsive initial state: sidebar open on desktop (lg+), closed on mobile/tablet
  const [showHistorySidebar, setShowHistorySidebar] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth >= 1024;
    }
    return false;
  });

  const [searchHistory, setSearchHistory] = useState<string>("");

  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [showScanPanel, setShowScanPanel] = useState(false);

  // Koneksi BE via useAi
  const { sendMessage } = useAi();

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Current active session
  const activeSession =
    sessions.find((s) => s.id === activeSessionId) ||
    sessions[0] ||
    DEFAULT_SESSIONS[0];
  const messages = activeSession ? activeSession.messages : INITIAL_MESSAGES;

  // Persist sessions to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("teratur_chat_history_v1", JSON.stringify(sessions));
    } catch (e) {
      console.error("Gagal menyimpan history ke localStorage:", e);
    }
  }, [sessions]);

  // Scroll to bottom when messages update or typing starts
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Helper to update messages inside the currently active session
  const updateActiveSessionMessages = useCallback(
    (updater: (prevMsgs: ChatMessage[]) => ChatMessage[]) => {
      setSessions((prevSessions) =>
        prevSessions.map((session) => {
          if (session.id === activeSessionId) {
            const updatedMsgs = updater(session.messages);
            let updatedTitle = session.title;

            // Auto title from first user message if default
            if (
              (session.title === "Percakapan Baru" ||
                session.title === "Percakapan Utama AI") &&
              updatedMsgs.length > 1
            ) {
              const firstUserMsg = updatedMsgs.find((m) => m.sender === "user");
              if (firstUserMsg) {
                const cleanText = firstUserMsg.text
                  .replace(/^[📷📊📦💰🎯💡\s]+/, "")
                  .trim();
                updatedTitle =
                  cleanText.slice(0, 30) + (cleanText.length > 30 ? "..." : "");
              }
            }

            return {
              ...session,
              title: updatedTitle || session.title,
              updatedAt: now(),
              messages: updatedMsgs,
            };
          }
          return session;
        }),
      );
    },
    [activeSessionId],
  );

  // ---- Start New Chat Session ----
  const handleNewChat = () => {
    const newId = `session-${Date.now()}`;
    const newSession: ChatSession = {
      id: newId,
      title: "Percakapan Baru",
      createdAt: "Hari ini, " + now(),
      updatedAt: now(),
      messages: [
        {
          id: `msg-${Date.now()}`,
          sender: "ai",
          text: "Halo! Sesi baru dimulai 👋 Ada yang bisa saya bantu terkait keuangan, omset, stok, atau scan struk hari ini?",
          timestamp: now(),
          suggestions: [
            "Analisis Omset Hari Ini",
            "Cek Stok Kritis",
            "Scan Nota Pengeluaran",
          ],
        },
      ],
    };
    setSessions((prev) => [newSession, ...prev]);
    setActiveSessionId(newId);
    setShowScanPanel(false);
    // On mobile screens, automatically close drawer after creating new chat
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setShowHistorySidebar(false);
    }
  };

  // ---- Delete Chat Session ----
  const handleDeleteSession = (sessionId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSessions((prev) => {
      const filtered = prev.filter((s) => s.id !== sessionId);
      if (filtered.length === 0) {
        const newId = `session-${Date.now()}`;
        const freshSession: ChatSession = {
          id: newId,
          title: "Percakapan Utama AI",
          createdAt: "Hari ini",
          updatedAt: now(),
          messages: INITIAL_MESSAGES,
        };
        setActiveSessionId(newId);
        return [freshSession];
      }
      if (activeSessionId === sessionId) {
        setActiveSessionId(filtered[0].id);
      }
      return filtered;
    });
  };

  // ---- Clear All History ----
  const handleClearAllHistory = () => {
    if (
      window.confirm(
        "Apakah Anda yakin ingin menghapus seluruh riwayat percakapan AI?",
      )
    ) {
      const newId = `session-${Date.now()}`;
      const freshSession: ChatSession = {
        id: newId,
        title: "Percakapan Utama AI",
        createdAt: "Hari ini",
        updatedAt: now(),
        messages: INITIAL_MESSAGES,
      };
      setSessions([freshSession]);
      setActiveSessionId(newId);
      localStorage.removeItem("teratur_chat_history_v1");
    }
  };

  // ---- Reset Current Active Chat ----
  const handleResetCurrentChat = () => {
    updateActiveSessionMessages(() => INITIAL_MESSAGES);
  };

  // ---- Send text message ----
  const handleSend = useCallback(
    (textToSend?: string) => {
      const text = (textToSend || inputValue).trim();
      if (!text && attachments.length === 0) return;
      if (text === "__SCAN_RECEIPT__") {
        setShowScanPanel(true);
        return;
      }

      const userMsg: ChatMessage = {
        id: `msg-${Date.now()}`,
        sender: "user",
        text: text || "(Mengirim lampiran)",
        timestamp: now(),
        attachments: attachments.length > 0 ? [...attachments] : undefined,
      };

      updateActiveSessionMessages((prev) => [...prev, userMsg]);
      setInputValue("");
      setAttachments([]);
      setIsTyping(true);

      const proceedAi = async () => {
        try {
          const res = await sendMessage({
            message: text,
            conversationId: activeSessionId.startsWith("session-") ? undefined : activeSessionId,
          });
          if (res?.message?.text) {
            const aiMsg: ChatMessage = {
              id: res.message.id || `msg-${Date.now() + 1}`,
              sender: "ai",
              text: res.message.text,
              timestamp: now(),
              suggestions: (res.message.suggestions as string[]) || [
                "Cek Stok Kritis",
                "Analisis Omset",
              ],
            };
            updateActiveSessionMessages((prev) => [...prev, aiMsg]);
            setIsTyping(false);
            return;
          }
        } catch {
          // fallback to local response jika server offline / endpoint mock
        }

        const { text: aiText, suggestions } = generateAiResponse(text);
        const aiMsg: ChatMessage = {
          id: `msg-${Date.now() + 1}`,
          sender: "ai",
          text: aiText,
          timestamp: now(),
          suggestions,
        };
        updateActiveSessionMessages((prev) => [...prev, aiMsg]);
        setIsTyping(false);
      };

      setTimeout(proceedAi, 800);
    },
    [inputValue, attachments, updateActiveSessionMessages, activeSessionId, sendMessage],
  );

  // ---- File upload ----
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const sizeMB = file.size / 1024 / 1024;
    if (sizeMB > FILE_SIZE_LIMIT_MB) return;

    const isImage = file.type.startsWith("image/");
    const attachId = `att-${Date.now()}`;

    if (isImage) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const preview = ev.target?.result as string;
        const newAtt: Attachment = {
          id: attachId,
          type: "receipt_scan",
          name: file.name,
          preview,
          size: file.size,
          isScanning: true,
        };
        setAttachments([newAtt]);
        setShowScanPanel(false);

        // Simulate AI OCR scanning
        setTimeout(() => {
          const demoData =
            DEMO_RECEIPTS[Math.floor(Math.random() * DEMO_RECEIPTS.length)];

          const userMsg: ChatMessage = {
            id: `msg-${Date.now()}`,
            sender: "user",
            text: `📷 Saya upload foto struk: **${file.name}**`,
            timestamp: now(),
            attachments: [
              {
                id: attachId,
                type: "receipt_scan",
                name: file.name,
                preview,
                size: file.size,
                isScanning: false,
                scanComplete: true,
                extractedData: demoData,
              },
            ],
          };
          const aiMsg: ChatMessage = {
            id: `msg-${Date.now() + 1}`,
            sender: "ai",
            text: `✅ Struk berhasil dipindai oleh AI Vision OCR (Keyakinan: **${demoData.confidence}%**)\n\nBerikut data yang berhasil diekstrak dari nota. **Silakan verifikasi angka dan rincian barang** di bawah sebelum menekan tombol "Simpan ke Kas" 👇`,
            timestamp: now(),
            isReceiptScan: true,
            receiptData: demoData,
            receiptVerified: false,
            receiptSaved: false,
          };
          updateActiveSessionMessages((prev) => [...prev, userMsg, aiMsg]);
          setAttachments([]);
        }, 1800);
      };
      reader.readAsDataURL(file);
    } else {
      const newAtt: Attachment = {
        id: attachId,
        type: "pdf",
        name: file.name,
        size: file.size,
      };
      setAttachments([newAtt]);
    }

    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // ---- Demo preset scan ----
  const handleDemoScan = (preset: ExtractedReceiptData, idx: number) => {
    setShowScanPanel(false);
    const previewSvg = makeDemoReceiptSvg(
      preset.merchant,
      preset.receiptNumber,
      preset.date,
      preset.itemName,
      `${preset.qty} ${preset.satuan}`,
      rupiah(preset.hargaSatuan),
      rupiah(preset.total),
      preset.metodeBayar,
    );
    const attachId = `att-demo-${Date.now()}`;

    const scanningMsg: ChatMessage = {
      id: `msg-scan-${Date.now()}`,
      sender: "user",
      text: `📷 Scan Struk Demo #${idx + 1}: **${preset.merchant}**`,
      timestamp: now(),
    };
    updateActiveSessionMessages((prev) => [...prev, scanningMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const aiMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: "ai",
        text: `✅ Struk demo berhasil dipindai (Keyakinan: **${preset.confidence}%**)\n\nData diekstrak dari nota. **Verifikasi angka** sebelum menekan "Simpan ke Kas" 👇`,
        timestamp: now(),
        isReceiptScan: true,
        receiptData: { ...preset },
        receiptVerified: false,
        receiptSaved: false,
        attachments: [
          {
            id: attachId,
            type: "receipt_scan",
            name: `demo-struk-${idx + 1}.svg`,
            preview: previewSvg,
            isScanning: false,
            scanComplete: true,
            extractedData: preset,
          },
        ],
      };
      updateActiveSessionMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1400);
  };

  // ---- Verify receipt ----
  const handleVerifyReceipt = (msgId: string) => {
    updateActiveSessionMessages((prev) =>
      prev.map((m) =>
        m.id === msgId
          ? { ...m, receiptVerified: true, receiptSaved: true }
          : m,
      ),
    );
    setTimeout(() => {
      const confirmMsg: ChatMessage = {
        id: `msg-confirm-${Date.now()}`,
        sender: "ai",
        text: "✅ **Pengeluaran berhasil dicatat ke Buku Kas!**\n\nData struk telah diverifikasi dan tersimpan di halaman Catatan Pengeluaran Harian. Laporan keuangan otomatis diperbarui.",
        timestamp: now(),
        suggestions: [
          "Scan Nota Pengeluaran Lain",
          "Lihat Catatan Pengeluaran",
          "Analisis Omset",
        ],
      };
      updateActiveSessionMessages((prev) => [...prev, confirmMsg]);
    }, 500);
  };

  // ---- Reject/rescan receipt ----
  const handleRejectReceipt = (msgId: string) => {
    updateActiveSessionMessages((prev) =>
      prev.map((m) =>
        m.id === msgId
          ? {
              ...m,
              text: "Struk ditolak. Silakan upload ulang atau pilih foto yang lebih jelas.",
              isReceiptScan: false,
            }
          : m,
      ),
    );
    setShowScanPanel(true);
  };

  // ---- Copy text ----
  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Filter sessions by search term
  const filteredSessions = sessions.filter((s) =>
    s.title.toLowerCase().includes(searchHistory.toLowerCase()),
  );

  return (
    <div className="pt-5 flex flex-col h-[calc(100dvh-130px)] sm:h-[calc(100dvh-140px)] lg:h-[calc(100vh-100px)] min-h-[500px] text-slate-800 selection:bg-[#337DBC]/10 relative">
      {/* ===== HEADER BAR ===== */}
      <div className="flex items-center justify-between p-2.5 sm:p-3.5 md:p-4 bg-white rounded-xl sm:rounded-2xl border border-slate-200/80 shadow-xs mb-1.5 sm:mb-2 shrink-0">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0">
            <img
              src={IloveTeraturLogo}
              alt="Logo TERATUR"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
              <h1 className="text-xs sm:text-sm md:text-base font-extrabold text-slate-900 truncate">
                Asisten Keuangan AI TERATUR
              </h1>
              <span className="bg-emerald-50 text-emerald-700 text-[9px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />{" "}
                Online
              </span>
              <span className="hidden xs:inline-flex items-center gap-1 bg-[#EEF2FF] text-[#4F46E5] text-[9px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-[#C7D2FE] shrink-0">
                <Sparkles className="w-2.5 h-2.5" /> OCR Struk Ready
              </span>
            </div>
            <p className="text-[10px] sm:text-xs text-slate-400 truncate hidden xs:block">
              Analisis real-time stok, omset, HPP & catat pengeluaran via foto
              struk
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          {/* History Toggle Button */}
          <button
            onClick={() => setShowHistorySidebar((v) => !v)}
            className={`p-1.5 xs:px-2.5 sm:px-3 sm:py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              showHistorySidebar
                ? "bg-[#EEF2FF] border-[#C7D2FE] text-[#4F46E5]"
                : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
            title="Riwayat Chat"
          >
            {showHistorySidebar ? (
              <PanelLeftClose className="w-4 h-4" />
            ) : (
              <History className="w-4 h-4 text-[#337DBC]" />
            )}
            <span className="hidden xs:inline">Riwayat</span>
            <span className="bg-slate-100 text-slate-700 px-1.5 py-0.2 rounded-full text-[10px] font-bold border border-slate-200">
              {sessions.length}
            </span>
          </button>

          {/* New Chat Button */}
          <button
            onClick={handleNewChat}
            className="p-1.5 xs:px-2.5 sm:px-3 sm:py-1.5 rounded-lg bg-[#337DBC] hover:bg-[#28669b] text-white font-bold text-xs flex items-center gap-1 transition-all shadow-xs cursor-pointer active:scale-95"
            title="Percakapan Baru"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden xs:inline">Chat Baru</span>
          </button>

          {/* Reset Current Session Button */}
          <button
            onClick={handleResetCurrentChat}
            className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 border border-slate-200 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
            title="Reset Percakapan Ini"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ===== MAIN BODY (SIDEBAR + CHAT AREA) ===== */}
      <div className="flex-1 flex gap-2 sm:gap-3 min-h-0 relative overflow-hidden">
        {/* ===================== HISTORY SIDEBAR (DESKTOP PANEL & MOBILE DRAWER) ===================== */}
        {showHistorySidebar && (
          <>
            {/* Mobile Backdrop Overlay */}
            <div
              className="lg:hidden fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-[1050] transition-opacity duration-300"
              onClick={() => setShowHistorySidebar(false)}
            />

            {/* History Panel */}
            <aside
              className={`fixed lg:relative inset-y-0 left-0 z-[1100] lg:z-auto w-[85vw] max-w-[320px] sm:w-80 lg:w-72 xl:w-80 bg-white border-r lg:border border-slate-200/80 rounded-r-2xl lg:rounded-2xl shadow-2xl lg:shadow-xs flex flex-col p-3.5 pt-[max(env(safe-area-inset-top),16px)] lg:pt-3.5 pb-[max(env(safe-area-inset-bottom),16px)] lg:pb-3.5 transition-transform duration-300 ease-in-out shrink-0 h-full ${
                showHistorySidebar
                  ? "translate-x-0"
                  : "-translate-x-full lg:translate-x-0"
              }`}
            >
              {/* Sidebar Header */}
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 shrink-0">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-blue-50 text-[#337DBC]">
                    <History className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-xs font-extrabold text-slate-800">
                      Riwayat Chat AI
                    </h2>
                    <p className="text-[10px] text-slate-400">
                      {sessions.length} sesi percakapan
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setShowHistorySidebar(false)}
                  className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 active:scale-95 transition cursor-pointer"
                  title="Tutup Riwayat"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Action: New Chat Button in Sidebar */}
              <button
                onClick={handleNewChat}
                className="w-full py-2 px-3 bg-[#337DBC] hover:bg-[#28669b] text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition shadow-xs mb-2 cursor-pointer active:scale-95 shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Mulai Percakapan Baru</span>
              </button>

              {/* Search History Filter */}
              <div className="relative mb-2 shrink-0">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Cari riwayat..."
                  value={searchHistory}
                  onChange={(e) => setSearchHistory(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#337DBC] text-slate-800 placeholder:text-slate-400"
                />
                {searchHistory && (
                  <button
                    onClick={() => setSearchHistory("")}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              {/* Session List */}
              <div className="flex-1 overflow-y-auto space-y-1.5 pr-0.5 scrollbar-thin">
                {filteredSessions.length === 0 ? (
                  <div className="py-8 text-center text-slate-400">
                    <MessageSquare className="w-6 h-6 mx-auto mb-1 opacity-50" />
                    <p className="text-xs font-medium">Tidak ada riwayat</p>
                  </div>
                ) : (
                  filteredSessions.map((session) => {
                    const isActive = session.id === activeSessionId;
                    const messageCount = session.messages.length;
                    return (
                      <div
                        key={session.id}
                        onClick={() => {
                          setActiveSessionId(session.id);
                          if (
                            typeof window !== "undefined" &&
                            window.innerWidth < 1024
                          ) {
                            setShowHistorySidebar(false);
                          }
                        }}
                        className={`group relative flex items-start gap-2.5 p-2.5 rounded-xl border transition-all cursor-pointer ${
                          isActive
                            ? "bg-blue-50/80 border-[#337DBC] shadow-xs"
                            : "bg-slate-50/50 border-slate-200/70 hover:bg-slate-100/80 hover:border-slate-300"
                        }`}
                      >
                        <MessageSquare
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            isActive
                              ? "text-[#337DBC]"
                              : "text-slate-400 group-hover:text-slate-600"
                          }`}
                        />

                        <div className="flex-1 min-w-0 pr-5">
                          <p
                            className={`text-xs font-bold truncate leading-tight ${
                              isActive ? "text-[#337DBC]" : "text-slate-800"
                            }`}
                          >
                            {session.title}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-[10px] text-slate-400 font-medium">
                              {session.createdAt}
                            </span>
                            <span className="text-[9px] bg-white border border-slate-200 text-slate-500 font-bold px-1.5 rounded-full">
                              {messageCount} pesan
                            </span>
                          </div>
                        </div>

                        {/* Delete Session Icon */}
                        <button
                          onClick={(e) => handleDeleteSession(session.id, e)}
                          className="absolute right-2 top-2.5 p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition opacity-100 lg:opacity-0 lg:group-hover:opacity-100 cursor-pointer"
                          title="Hapus Percakapan"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Sidebar Footer */}
              <div className="pt-2 mt-2 border-t border-slate-100 shrink-0 flex items-center justify-between text-[11px]">
                <span className="text-slate-400 font-medium">
                  Tersimpan di Lokal
                </span>
                <button
                  onClick={handleClearAllHistory}
                  className="text-slate-400 hover:text-rose-600 font-bold transition flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Hapus Semua</span>
                </button>
              </div>
            </aside>
          </>
        )}

        {/* ===================== CHAT MAIN CONTAINER ===================== */}
        <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
          {/* Quick Prompts Carousel */}
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1.5 sm:pb-2 pt-0.5 -mx-1 px-1 sm:mx-0 sm:px-0 scrollbar-none snap-x shrink-0">
            {QUICK_PROMPTS.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(item.prompt)}
                className={`snap-start flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-1.5 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg sm:rounded-xl text-left transition-all shadow-xs shrink-0 group active:scale-95 cursor-pointer ${
                  item.prompt === "__SCAN_RECEIPT__"
                    ? "hover:border-[#4F46E5]/40 border-[#C7D2FE]"
                    : "hover:border-[#337DBC]/40"
                }`}
              >
                <div
                  className={`p-1 rounded-md transition-colors ${
                    item.prompt === "__SCAN_RECEIPT__"
                      ? "bg-[#EEF2FF] group-hover:bg-[#E0E7FF]"
                      : "bg-slate-100 group-hover:bg-blue-50"
                  }`}
                >
                  {item.icon}
                </div>
                <span
                  className={`text-[10px] sm:text-[11px] font-bold whitespace-nowrap ${
                    item.prompt === "__SCAN_RECEIPT__"
                      ? "text-[#4F46E5] group-hover:text-[#3730A3]"
                      : "text-slate-700 group-hover:text-[#337DBC]"
                  }`}
                >
                  {item.title}
                </span>
              </button>
            ))}
          </div>

          {/* Chat Messages Area */}
          <div className="flex-1 overflow-y-auto p-2.5 sm:p-4 bg-white rounded-xl sm:rounded-2xl border border-slate-200/80 shadow-xs space-y-3 sm:space-y-4 my-1 sm:my-1.5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start gap-2 sm:gap-2.5 ${
                  msg.sender === "user" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                {/* Avatar */}
                <div
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 text-white font-bold text-xs shadow-xs ${
                    msg.sender === "user" ? "bg-[#337DBC]" : ""
                  }`}
                >
                  {msg.sender === "user" ? (
                    <User className="w-3.5 h-3.5" />
                  ) : (
                    <img
                      src={IloveTeraturLogo}
                      alt="AI"
                      className="w-full h-full object-contain"
                    />
                  )}
                </div>

                {/* Bubble */}
                <div
                  className={`max-w-[92%] xs:max-w-[85%] sm:max-w-[78%] md:max-w-[72%] space-y-1 ${
                    msg.sender === "user"
                      ? "items-end text-right"
                      : "items-start"
                  }`}
                >
                  <div
                    className={`p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl text-xs sm:text-[13px] leading-relaxed shadow-2xs whitespace-pre-line text-left ${
                      msg.sender === "user"
                        ? "bg-[#337DBC] text-white rounded-tr-xs font-medium"
                        : "bg-slate-50 text-slate-800 border border-slate-200/70 rounded-tl-xs"
                    }`}
                  >
                    {msg.text}

                    {/* Attachments */}
                    {msg.attachments &&
                      msg.attachments.map((att) => (
                        <div key={att.id} className="mt-2">
                          {att.preview && att.type === "receipt_scan" && (
                            <div className="relative">
                              <img
                                src={att.preview}
                                alt={att.name}
                                className="max-h-36 sm:max-h-48 rounded-xl border border-white/30 object-contain bg-white/10 mt-1"
                              />
                              {att.isScanning && (
                                <div className="absolute inset-0 bg-slate-900/60 rounded-xl flex flex-col items-center justify-center gap-2">
                                  <Loader2 className="w-6 h-6 text-white animate-spin" />
                                  <p className="text-white text-[11px] font-bold">
                                    AI Memindai Struk...
                                  </p>
                                </div>
                              )}
                            </div>
                          )}
                          {att.type === "pdf" && (
                            <div className="mt-2 inline-flex items-center gap-2 bg-white/20 border border-white/30 rounded-lg px-2.5 py-1.5">
                              <FileText className="w-4 h-4" />
                              <span className="text-xs font-semibold">
                                {att.name}
                              </span>
                            </div>
                          )}
                        </div>
                      ))}
                  </div>

                  {/* Receipt Verification Card */}
                  {msg.sender === "ai" &&
                    msg.isReceiptScan &&
                    msg.receiptData && (
                      <ReceiptVerifyCard
                        receiptData={msg.receiptData}
                        previewImg={msg.attachments?.[0]?.preview}
                        messageId={msg.id}
                        onVerify={handleVerifyReceipt}
                        onReject={handleRejectReceipt}
                        verified={msg.receiptVerified}
                        saved={msg.receiptSaved}
                      />
                    )}

                  {/* Timestamp & Copy Button */}
                  <div
                    className={`flex items-center gap-2 text-[10px] text-slate-400 px-1 ${
                      msg.sender === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <span>{msg.timestamp}</span>
                    {msg.sender === "ai" && (
                      <button
                        onClick={() => handleCopy(msg.id, msg.text)}
                        className="hover:text-[#337DBC] transition flex items-center gap-0.5 cursor-pointer"
                      >
                        {copiedId === msg.id ? (
                          <Check className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        <span>
                          {copiedId === msg.id ? "Tersalin" : "Salin"}
                        </span>
                      </button>
                    )}
                  </div>

                  {/* Suggestion Pills */}
                  {msg.suggestions && msg.suggestions.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-1.5">
                      {msg.suggestions.map((sug, i) => (
                        <button
                          key={i}
                          onClick={() => handleSend(sug)}
                          className="text-[10px] sm:text-[11px] font-bold bg-blue-50 hover:bg-[#337DBC] text-[#337DBC] hover:text-white px-2 py-1 sm:px-2.5 sm:py-1 rounded-lg border border-blue-200/60 transition-all active:scale-95 cursor-pointer text-left"
                        >
                          💡 {sug}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0">
                  <img
                    src={IloveTeraturLogo}
                    alt="AI"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="p-2 sm:p-2.5 bg-slate-50 rounded-xl rounded-tl-xs border border-slate-200/70 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#84C163] animate-ping" />
                  <span className="text-[11px] text-slate-500 font-medium">
                    Menganalisis data toko...
                  </span>
                </div>
              </div>
            )}

            {/* Scan Struk Panel */}
            {showScanPanel && (
              <div className="border-2 border-dashed border-[#C7D2FE] bg-[#F5F3FF] rounded-xl sm:rounded-2xl p-3 sm:p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-[#4F46E5] rounded-lg flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4 text-amber-300" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold text-[#3730A3] truncate">
                        ✨ Scan Struk Belanja via AI
                      </p>
                      <p className="text-[10px] text-[#6366F1] truncate">
                        Upload foto nota fisik atau coba preset demo
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowScanPanel(false)}
                    className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-white transition cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <label className="relative border-2 border-dashed border-[#C7D2FE] hover:border-[#4F46E5] bg-white rounded-xl p-3 sm:p-4 flex flex-col items-center gap-1.5 sm:gap-2 cursor-pointer transition group text-center">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  />
                  <Camera className="w-6 h-6 sm:w-7 sm:h-7 text-[#6366F1] group-hover:scale-110 transition" />
                  <p className="text-xs font-bold text-[#3730A3]">
                    Unggah Foto Struk / Nota Fisik
                  </p>
                  <p className="text-[10px] text-slate-500">
                    JPG, PNG, HEIF — Maks {FILE_SIZE_LIMIT_MB}MB
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold text-[#4F46E5] bg-[#EEF2FF] border border-[#C7D2FE] px-3 py-1 rounded-full">
                    📎 Pilih Berkas
                  </span>
                </label>

                <div>
                  <p className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wide mb-2 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-500" /> Coba Preset
                    Struk Demo:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    {DEMO_RECEIPTS.map((preset, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleDemoScan(preset, idx)}
                        className="text-left p-2.5 sm:p-3 rounded-xl bg-white border border-slate-200 hover:border-[#4F46E5] hover:bg-[#F5F3FF] transition group shadow-xs cursor-pointer"
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[9px] sm:text-[10px] font-bold text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded">
                            Demo #{idx + 1}
                          </span>
                          <span className="text-[9px] sm:text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                            {preset.confidence}%
                          </span>
                        </div>
                        <p className="text-xs font-bold text-slate-800 group-hover:text-[#4F46E5] transition leading-tight truncate">
                          {preset.merchant}
                        </p>
                        <p className="text-[10px] text-slate-500 mt-0.5 truncate">
                          {preset.itemName}
                        </p>
                        <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-slate-100">
                          <span className="text-xs font-black text-rose-600">
                            {rupiah(preset.total)}
                          </span>
                          <ChevronRight className="w-3.5 h-3.5 text-[#4F46E5] group-hover:translate-x-0.5 transition" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <div className="bg-white rounded-xl sm:rounded-2xl border border-slate-200/80 shadow-xs shrink-0 overflow-hidden">
            {/* Attachment Preview */}
            {attachments.length > 0 && (
              <div className="px-3 pt-2.5 flex gap-2 flex-wrap">
                {attachments.map((att) => (
                  <div key={att.id} className="relative">
                    {att.preview ? (
                      <div className="relative">
                        <img
                          src={att.preview}
                          alt={att.name}
                          className="h-10 w-10 sm:h-12 sm:w-12 object-cover rounded-lg border border-slate-200"
                        />
                        {att.isScanning && (
                          <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center">
                            <Loader2 className="w-4 h-4 text-white animate-spin" />
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="h-9 sm:h-10 px-2 sm:px-2.5 bg-slate-100 rounded-lg border border-slate-200 flex items-center gap-1.5">
                        <FileText className="w-4 h-4 text-slate-500" />
                        <span className="text-[10px] sm:text-[11px] font-medium text-slate-700 max-w-[80px] sm:max-w-[120px] truncate">
                          {att.name}
                        </span>
                      </div>
                    )}
                    {!att.isScanning && (
                      <button
                        onClick={() => setAttachments([])}
                        className="absolute -top-1 -right-1 w-4 h-4 bg-slate-700 text-white rounded-full flex items-center justify-center cursor-pointer"
                      >
                        <X className="w-2.5 h-2.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}

            <div className="flex items-center gap-1 sm:gap-2 p-1.5 sm:p-2.5">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center text-slate-400 hover:text-[#4F46E5] hover:bg-[#EEF2FF] rounded-lg transition shrink-0 cursor-pointer"
                title="Upload Foto Struk / File"
              >
                <Paperclip className="w-4 h-4" />
              </button>

              <button
                onClick={() => setShowScanPanel((v) => !v)}
                className={`w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-lg transition shrink-0 cursor-pointer ${
                  showScanPanel
                    ? "bg-[#4F46E5] text-white"
                    : "text-[#4F46E5] hover:bg-[#EEF2FF]"
                }`}
                title="Scan Struk AI"
              >
                <Image className="w-4 h-4" />
              </button>

              <textarea
                ref={textareaRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                rows={1}
                placeholder="Tanya stok, omset, HPP, atau upload struk..."
                className="flex-1 px-2 py-1.5 text-xs sm:text-sm bg-transparent border-0 focus:outline-none focus:ring-0 resize-none text-slate-800 placeholder:text-slate-400 min-h-[36px] max-h-24 leading-normal"
              />

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,.pdf,.csv,.xlsx"
                onChange={handleFileSelect}
                className="hidden"
              />

              <button
                onClick={() => handleSend()}
                disabled={
                  (!inputValue.trim() && attachments.length === 0) || isTyping
                }
                className={`h-8 w-8 sm:h-auto sm:w-auto p-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all shrink-0 cursor-pointer ${
                  (inputValue.trim() || attachments.length > 0) && !isTyping
                    ? "bg-[#337DBC] hover:bg-[#28669b] text-white shadow-xs active:scale-95"
                    : "bg-slate-100 text-slate-400 cursor-not-allowed"
                }`}
                title="Kirim Pesan"
              >
                <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Kirim</span>
              </button>
            </div>

            {/* Bottom Hint */}
            <div className="hidden sm:flex px-3 pb-2 items-center gap-3 flex-wrap border-t border-slate-100/60 pt-1.5">
              <div className="flex items-center gap-1 text-[10px] text-slate-400">
                <Paperclip className="w-3 h-3" />
                <span>Upload foto struk untuk scan AI</span>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-slate-400">
                <ShoppingCart className="w-3 h-3" />
                <span>Tanya analisis keuangan bisnis</span>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-slate-400">
                <BarChart2 className="w-3 h-3" />
                <span>Laporan omset real-time</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatAIContent;
