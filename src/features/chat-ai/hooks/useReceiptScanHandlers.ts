import { useEffect, useRef } from "react";
import type { ChatMessage, ExtractedReceiptData } from "@/features/chat-ai/types";
import { makeDemoReceiptSvg, now, rupiah } from "@/features/chat-ai/data/chatHelpers";

interface UseReceiptScanHandlersParams {
  updateActiveSessionMessages: (
    updater: (prevMsgs: ChatMessage[]) => ChatMessage[],
  ) => void;
  setShowScanPanel: (value: boolean) => void;
  setIsTyping: (value: boolean) => void;
}

export const useReceiptScanHandlers = ({
  updateActiveSessionMessages,
  setShowScanPanel,
  setIsTyping,
}: UseReceiptScanHandlersParams) => {
  const timersRef = useRef<number[]>([]);

  useEffect(
    () => () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    },
    [],
  );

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

    timersRef.current.push(
      window.setTimeout(() => {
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
      }, 1400),
    );
  };

  const handleVerifyReceipt = (msgId: string) => {
    updateActiveSessionMessages((prev) =>
      prev.map((m) =>
        m.id === msgId
          ? { ...m, receiptVerified: true, receiptSaved: true }
          : m,
      ),
    );
    timersRef.current.push(
      window.setTimeout(() => {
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
      }, 500),
    );
  };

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

  return {
    handleDemoScan,
    handleVerifyReceipt,
    handleRejectReceipt,
  };
};
