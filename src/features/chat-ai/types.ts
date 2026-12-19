import type { ReactNode } from "react";

export type AttachmentType = "image" | "pdf" | "csv" | "receipt_scan";

export interface ExtractedReceiptData {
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

export interface Attachment {
  id: string;
  type: AttachmentType;
  name: string;
  preview?: string;
  size?: number;
  isScanning?: boolean;
  scanComplete?: boolean;
  extractedData?: ExtractedReceiptData;
}

export interface ChatMessage {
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

export interface ChatSession {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessage[];
}

export interface QuickPrompt {
  icon: ReactNode;
  title: string;
  prompt: string;
}
