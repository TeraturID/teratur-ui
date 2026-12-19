import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import { TOPICS, type TopicOption } from "@/features/public/data/contactTopics";

interface FloatingContactTopicMenuProps {
  onSelectTopic: (topic: TopicOption) => void;
  onClose: () => void;
}

export const FloatingContactTopicMenu: React.FC<
  FloatingContactTopicMenuProps
> = ({ onSelectTopic, onClose }) => {
  return (
    <div>
      <h2 className="text-[1.3rem] font-semibold leading-tight tracking-[-0.03em] text-[#030303]">
        Halo!
      </h2>
      <p className="mb-5 mt-1.5 text-[0.78rem] leading-relaxed text-[#5f5f5f]">
        Terima kasih telah menghubungi{" "}
        <span className="font-semibold text-[#0055cc]">Teratur.Id</span>. Apa
        yang bisa kami bantu?
      </p>

      <div className="space-y-1">
        {TOPICS.map((topic) => {
          const IconComp = topic.icon;
          return (
            <button
              key={topic.id}
              onClick={() => onSelectTopic(topic)}
              className="group flex w-full items-center gap-3 rounded-xl border border-transparent px-3 py-3 text-left transition-colors hover:border-[#006aff]/15 hover:bg-[#006aff]/[0.05] focus:outline-none"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#006aff]/[0.08] transition-colors group-hover:bg-[#006aff]">
                <IconComp className="h-4 w-4 text-[#006aff] transition-colors group-hover:text-white" />
              </div>
              <span className="flex-1 text-[0.8rem] font-medium leading-snug text-[#333333] transition-colors group-hover:text-[#030303]">
                {topic.label}
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-black/25 transition-[transform,color] group-hover:translate-x-0.5 group-hover:text-[#006aff]" />
            </button>
          );
        })}
      </div>

      <div className="mt-5 border-t border-black/10 pt-4 text-center">
        <Link
          to={ROUTES.BANTUAN}
          onClick={onClose}
          className="text-[0.7rem] font-semibold text-black/40 transition-colors hover:text-[#006aff]"
        >
          Lihat Pusat Bantuan &amp; FAQ →
        </Link>
      </div>
    </div>
  );
};
