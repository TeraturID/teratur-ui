import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type RefObject,
} from "react";
import type { Attachment, ChatMessage } from "@/features/chat-ai/types";
import { FILE_SIZE_LIMIT_MB, now } from "@/features/chat-ai/data/chatHelpers";
import { DEMO_RECEIPTS } from "@/features/chat-ai/data/demoReceipts";

interface UseFileAttachmentsParams {
  updateActiveSessionMessages: (
    updater: (prevMsgs: ChatMessage[]) => ChatMessage[],
  ) => void;
  fileInputRef: RefObject<HTMLInputElement | null>;
}

export const useFileAttachments = ({
  updateActiveSessionMessages,
  fileInputRef,
}: UseFileAttachmentsParams) => {
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [showScanPanel, setShowScanPanel] = useState(false);
  const scanTimerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (scanTimerRef.current !== null) {
        window.clearTimeout(scanTimerRef.current);
      }
    },
    [],
  );

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const sizeMB = file.size / 1024 / 1024;
    if (sizeMB > FILE_SIZE_LIMIT_MB) return;

    if (scanTimerRef.current !== null) {
      window.clearTimeout(scanTimerRef.current);
      scanTimerRef.current = null;
    }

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
        scanTimerRef.current = window.setTimeout(() => {
          scanTimerRef.current = null;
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

  return {
    attachments,
    setAttachments,
    showScanPanel,
    setShowScanPanel,
    handleFileSelect,
  };
};
