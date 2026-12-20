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
      <h2 className="text-[1.3rem] font-semibold leading-tight tracking-[-0.03em] text-[#0A0A0A]">
        Halo!
      </h2>
      <p className="mb-5 mt-1.5 text-[0.78rem] leading-relaxed text-[#525252]">
        Terima kasih telah menghubungi{" "}
        <span className="font-semibold text-[#0052CC]">Teratur.Id</span>. Apa
        yang bisa kami bantu?
      </p>

      <div className="space-y-1">
        {TOPICS.map((topic) => {
          const IconComp = topic.icon;
          return (
            <button
              key={topic.id}
              onClick={() => onSelectTopic(topic)}
              className="group flex w-full items-center gap-3 rounded-xl border border-transparent px-3 py-3 text-left transition-colors hover:border-[#0066FF]/15 hover:bg-[#0066FF]/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0066FF]/[0.08] transition-colors group-hover:bg-[#0066FF]">
                <IconComp className="h-4 w-4 text-[#0066FF] transition-colors group-hover:text-white" />
              </div>
              <span className="flex-1 text-[0.8rem] font-medium leading-snug text-[#262626] transition-colors group-hover:text-[#0A0A0A]">
                {topic.label}
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-[#0A0A0A]/25 transition-[transform,color] group-hover:translate-x-0.5 group-hover:text-[#0066FF]" />
            </button>
          );
        })}
      </div>

      <div className="mt-5 border-t border-[#0A0A0A]/10 pt-4 text-center">
        <Link
          to={ROUTES.BANTUAN}
          onClick={onClose}
          className="rounded-sm text-[0.7rem] font-semibold text-[#0A0A0A]/40 transition-colors hover:text-[#0066FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2"
        >
          Lihat Pusat Bantuan &amp; FAQ →
        </Link>
      </div>
    </div>
  );
};
