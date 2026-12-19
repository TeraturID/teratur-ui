import { useEffect, useRef, useState } from "react";
import { Form } from "antd";
import { FAQ_LIST } from "@/features/help-center/data/faqList";

export const useHelpCenter = () => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [ticketForm] = Form.useForm();
  const submitTimerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (submitTimerRef.current !== null) {
        window.clearTimeout(submitTimerRef.current);
      }
    },
    [],
  );

  const filteredFAQ = FAQ_LIST.filter((item) => {
    const matchSearch =
      item.question.toLowerCase().includes(search.toLowerCase()) ||
      item.answer.toLowerCase().includes(search.toLowerCase());
    const matchCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    return matchSearch && matchCategory;
  });

  const handleTicketSubmit = () => {
    setIsSubmitted(true);
    if (submitTimerRef.current !== null) {
      window.clearTimeout(submitTimerRef.current);
    }
    submitTimerRef.current = window.setTimeout(() => {
      submitTimerRef.current = null;
      setIsSubmitted(false);
      setIsTicketModalOpen(false);
      ticketForm.resetFields();
    }, 2000);
  };

  return {
    search,
    setSearch,
    selectedCategory,
    setSelectedCategory,
    isTicketModalOpen,
    setIsTicketModalOpen,
    isSubmitted,
    ticketForm,
    filteredFAQ,
    handleTicketSubmit,
  };
};

export type HelpCenterState = ReturnType<typeof useHelpCenter>;
