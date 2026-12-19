import type React from "react";
import { BookOpen, Headphones, Phone, Zap } from "lucide-react";

export interface TopicOption {
  id: string;
  label: string;
  icon: React.ElementType;
  waMessage: string;
}

export const TOPICS: TopicOption[] = [
  {
    id: "subscribe",
    icon: Zap,
    label: "Ingin berlangganan atau perpanjang paket?",
    waMessage:
      "Halo tim Teratur.Id! Saya ingin berlangganan atau memperpanjang paket Teratur.Id.",
  },
  {
    id: "packages",
    icon: BookOpen,
    label: "Punya pertanyaan tentang paket atau harga?",
    waMessage:
      "Halo tim Teratur.Id! Saya ingin tahu lebih lanjut tentang paket dan harga yang tersedia.",
  },
  {
    id: "demo",
    icon: Phone,
    label: "Mau jadwalkan demo atau pelatihan staf?",
    waMessage:
      "Halo tim Teratur.Id! Saya ingin menjadwalkan sesi demo atau pelatihan untuk tim saya.",
  },
  {
    id: "support",
    icon: Headphones,
    label: "Ada masalah atau butuh bantuan teknis?",
    waMessage:
      "Halo tim Teratur.Id! Saya mengalami kendala dan membutuhkan bantuan teknis.",
  },
];

export const WHATSAPP_NUMBER = "6282199887766"; // Nomor WhatsApp Teratur

