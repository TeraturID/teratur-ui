import { useState } from "react";
import { Form } from "antd";
import { toast } from "sonner";
import { FAQ_LIST } from "@/features/help-center/data/faqList";

export interface TicketFormValues {
  subjek: string;
  kategori: string;
  pesan: string;
}

export const useHelpCenter = () => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);
  const [ticketForm] = Form.useForm<TicketFormValues>();

  const filteredFAQ = FAQ_LIST.filter((item) => {
    const matchSearch =
      item.question.toLowerCase().includes(search.toLowerCase()) ||
      item.answer.toLowerCase().includes(search.toLowerCase());
    const matchCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    return matchSearch && matchCategory;
  });

  const handleTicketSubmit = (values: TicketFormValues) => {
    const subject = `[Tiket Bantuan] ${values.kategori} - ${values.subjek}`;
    const body = `Kategori: ${values.kategori}\nSubjek: ${values.subjek}\n\nDetail Kendala:\n${values.pesan}`;
    window.location.href = `mailto:support@teratur.id?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast.info("Membuka aplikasi email Anda untuk mengirim tiket.");
    setIsTicketModalOpen(false);
    ticketForm.resetFields();
  };

  return {
    search,
    setSearch,
    selectedCategory,
    setSelectedCategory,
    isTicketModalOpen,
    setIsTicketModalOpen,
    ticketForm,
    filteredFAQ,
    handleTicketSubmit,
  };
};

export type HelpCenterState = ReturnType<typeof useHelpCenter>;
