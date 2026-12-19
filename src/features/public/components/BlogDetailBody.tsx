import React from "react";
import { Tag } from "lucide-react";
import type { BlogPost } from "@/features/public/data/blogData";

interface BlogDetailBodyProps {
  post: BlogPost;
}

export const BlogDetailBody: React.FC<BlogDetailBodyProps> = ({ post }) => {
  return (
    <>
      <div className="h-[300px] sm:h-[450px] rounded-3xl overflow-hidden shadow-xl border border-slate-200 relative">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-slate-200 shadow-sm space-y-6 text-slate-700 leading-relaxed font-sans text-base sm:text-lg">
        {post.content.map((paragraph, idx) => {
          if (paragraph.startsWith("### ")) {
            return (
              <h3
                key={idx}
                className="text-xl sm:text-2xl font-black text-slate-900 pt-4 border-t border-slate-100"
              >
                {paragraph.replace("### ", "")}
              </h3>
            );
          }
          return (
            <p key={idx} className="text-slate-600 leading-relaxed">
              {paragraph}
            </p>
          );
        })}

        <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
            <Tag className="w-3.5 h-3.5" /> Topik:
          </span>
          {post.tags.map((tag, tIdx) => (
            <span
              key={tIdx}
              className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold hover:bg-[#84C163]/15 hover:text-[#84C163] transition cursor-pointer"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </>
  );
};
