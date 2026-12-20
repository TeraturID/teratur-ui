import type { BisnisProfile } from "@/features/profile/types";

interface PaketStyle {
  bg: string;
  text: string;
  border: string;
  label: string;
}

export const PAKET_STYLE: Record<string, PaketStyle> = {
  starter: {
    bg: "bg-[#F6F6F6]",
    text: "text-[#525252]",
    border: "border-[#E2E2E2]",
    label: "Starter",
  },
  growth: {
    bg: "bg-[#EBF3FF]",
    text: "text-[#0052CC]",
    border: "border-[#0066FF]",
    label: "Growth",
  },
  pro: {
    bg: "bg-[#ECFAE9]",
    text: "text-[#1D7F0E]",
    border: "border-[#48C92B]",
    label: "Pro",
  },
  business: {
    bg: "bg-[#EBF3FF]",
    text: "text-[#0052CC]",
    border: "border-[#0066FF]",
    label: "Business",
  },
  free_trial: {
    bg: "bg-[#FEF3C7]",
    text: "text-[#92400E]",
    border: "border-[#FDE68A]",
    label: "Free Trial",
  },
};

export const getPaketStyle = (paket: BisnisProfile["paket"]): PaketStyle =>
  PAKET_STYLE[paket] || PAKET_STYLE.starter;
