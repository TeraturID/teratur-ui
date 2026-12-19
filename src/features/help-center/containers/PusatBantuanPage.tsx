import React from "react";
import { MainLayout } from "@/app/layouts/MainLayout";
import { useHelpCenter } from "@/features/help-center/hooks/useHelpCenter";
import { HelpCenterHero } from "@/features/help-center/components/HelpCenterHero";
import { SupportCards } from "@/features/help-center/components/SupportCards";
import { QuickGuidesSection } from "@/features/help-center/components/QuickGuidesSection";
import { HelpFaqSection } from "@/features/help-center/components/HelpFaqSection";
import { TicketModal } from "@/features/help-center/components/TicketModal";

export const PusatBantuanPage: React.FC = () => {
  const {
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
  } = useHelpCenter();

  return (
    <MainLayout>
      <div className="space-y-6 mx-auto">
        <HelpCenterHero search={search} onSearchChange={setSearch} />
        <SupportCards onOpenTicket={() => setIsTicketModalOpen(true)} />
        <QuickGuidesSection />
        <HelpFaqSection
          search={search}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          filteredFAQ={filteredFAQ}
        />
        <TicketModal
          open={isTicketModalOpen}
          isSubmitted={isSubmitted}
          ticketForm={ticketForm}
          onClose={() => setIsTicketModalOpen(false)}
          onSubmit={handleTicketSubmit}
        />
      </div>
    </MainLayout>
  );
};
