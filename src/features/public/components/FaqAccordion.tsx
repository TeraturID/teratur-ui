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
      item.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4"
      data-reveal="fade-up"
    >
      <h3 className="text-xl font-black text-slate-900 mb-6">
        Pertanyaan Populer
      </h3>

      {filteredFaqs.length === 0 ? (
        <p className="text-center py-8 text-slate-400 text-sm">
          Tidak ditemukan jawaban untuk kata kunci tersebut.
        </p>
      ) : (
        filteredFaqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="border border-slate-100 rounded-2xl overflow-hidden bg-slate-50/50 transition-[border-color,box-shadow] duration-200 hover:border-slate-200"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 hover:text-[#84C163] transition-colors duration-200"
              >
                <span className="flex-1">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 transition-transform duration-300 ease-out ${
                    isOpen ? "rotate-180 text-[#84C163]" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="motion-enter p-4 sm:p-5 pt-0 text-slate-600 text-sm leading-relaxed border-t border-slate-100 bg-white">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
};
