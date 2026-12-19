import type { ChatMessage, ChatSession } from "@/features/chat-ai/types";
import { now } from "@/features/chat-ai/data/chatHelpers";
import { DEMO_RECEIPTS } from "@/features/chat-ai/data/demoReceipts";

export const INITIAL_MESSAGES: ChatMessage[] = [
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

export const DEFAULT_SESSIONS: ChatSession[] = [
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
