import type { ReactNode } from "react";

export interface ChatMessage {
  id: string;
  sender: "ai" | "user";
  text: string;
  timestamp: string;
  suggestions?: string[];
}

export interface QuickPrompt {
  icon: ReactNode;
  title: string;
  prompt: string;
}
