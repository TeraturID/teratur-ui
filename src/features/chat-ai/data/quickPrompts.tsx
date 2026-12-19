import { TrendingUp, Boxes, DollarSign, Zap, Receipt } from "lucide-react";
import type { QuickPrompt } from "@/features/chat-ai/types";

export const QUICK_PROMPTS: QuickPrompt[] = [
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
