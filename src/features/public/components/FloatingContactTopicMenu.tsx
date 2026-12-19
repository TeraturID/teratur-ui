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
      <h2 className="text-xl font-extrabold text-slate-900 leading-tight mb-1">
        Halo!
      </h2>
      <p className="text-xs text-slate-500 leading-relaxed mb-5">
        Terima kasih telah menghubungi{" "}
        <span className="font-bold text-[#84C163]">Teratur.Id</span>. Apa yang
        bisa kami bantu?
      </p>

      <div className="space-y-1">
        {TOPICS.map((topic) => {
          const IconComp = topic.icon;
          return (
            <button
              key={topic.id}
              onClick={() => onSelectTopic(topic)}
              className="w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-left hover:bg-[#84C163]/8 group transition-colors focus:outline-none border border-transparent hover:border-[#84C163]/20"
            >
              <div className="w-8 h-8 rounded-lg bg-[#84C163]/12 flex items-center justify-center shrink-0 group-hover:bg-[#84C163]/20 transition-colors">
                <IconComp className="w-4 h-4 text-[#84C163]" />
              </div>
              <span className="flex-1 text-[13px] font-medium text-slate-700 leading-snug group-hover:text-slate-900">
                {topic.label}
              </span>
              <ChevronRight className="w-4 h-4 text-slate-300 shrink-0 group-hover:text-[#84C163] group-hover:translate-x-0.5 transition-all" />
            </button>
          );
        })}
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100 text-center">
        <Link
          to={ROUTES.BANTUAN}
          onClick={onClose}
          className="text-[11px] font-semibold text-slate-400 hover:text-[#84C163] transition-colors"
        >
          Lihat Pusat Bantuan & FAQ →
        </Link>
      </div>
    </div>
  );
};
