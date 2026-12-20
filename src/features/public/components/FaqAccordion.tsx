import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/features/public/data/faqItems";

interface FaqAccordionProps {
  searchTerm: string;
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ searchTerm }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filteredFaqs = FAQ_ITEMS.filter(
    (item) =>
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div data-reveal="fade-up">
      <div className="mb-6">
        <span className="public-eyebrow text-[#0066FF]">FAQ</span>
        <h2 className="public-h3 mt-3">Pertanyaan Populer</h2>
      </div>

      <div className="overflow-hidden rounded-[1.6rem] border border-[#0A0A0A]/10 bg-white">
        {filteredFaqs.length === 0 ? (
          <p className="px-6 py-12 text-center text-[0.86rem] text-[#A3A3A3]">
            Tidak ditemukan jawaban untuk kata kunci tersebut.
          </p>
        ) : (
          filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="border-b border-[#0A0A0A]/10 last:border-b-0"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-display text-[1.02rem] font-medium text-[#0A0A0A] transition-colors duration-200 hover:text-[#0066FF] sm:px-7 sm:py-6 sm:text-[1.1rem]"
                >
                  <span className="flex-1">{faq.question}</span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-[background-color,color,transform] duration-300 ${
                      isOpen
                        ? "rotate-180 bg-[#0066FF] text-white"
                        : "bg-[#F6F6F6] text-[#525252]"
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>
                {isOpen && (
                  <div className="motion-enter border-t border-[#0A0A0A]/10 bg-[#F6F6F6] px-5 py-5 text-[0.86rem] leading-relaxed text-[#525252] sm:px-7 sm:py-6">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
