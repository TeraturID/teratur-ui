import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ChevronRight, Clock } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import type { BlogPost } from "@/features/public/data/blogData";

interface BlogDetailHeaderProps {
  post: BlogPost;
  onBack: () => void;
}

export const BlogDetailHeader: React.FC<BlogDetailHeaderProps> = ({
  post,
  onBack,
}) => {
  return (
    <>
      <div
        className="flex items-center justify-between text-xs text-slate-400 font-medium"
        data-reveal="fade-down"
      >
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-slate-600 hover:text-[#84C163] transition-colors duration-200 font-bold"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Daftar Artikel
        </button>
        <div className="flex items-center gap-1">
          <Link to={ROUTES.LANDING} className="hover:text-[#84C163]">
            Beranda
          </Link>
          <ChevronRight className="w-3 h-3" />
          <Link to={ROUTES.BLOG} className="hover:text-[#84C163]">
            Blog
          </Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-800 font-bold truncate max-w-[150px]">
            {post.category}
          </span>
        </div>
      </div>

      <div className="space-y-4" data-reveal="fade-up">
        <span className="inline-block px-3.5 py-1 rounded-full bg-[#84C163]/15 text-[#84C163] border border-[#84C163]/30 text-xs font-extrabold uppercase tracking-wider">
          {post.category}
        </span>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-y border-slate-200 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#84C163] flex items-center justify-center text-white font-extrabold text-sm shadow-md">
              {post.author[0]}
            </div>
            <div>
              <h4 className="text-xs font-extrabold text-slate-900">
                {post.author}
              </h4>
              <p className="text-[10px] text-slate-400">{post.authorRole}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-400 font-medium">
            <span>{post.date}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#84C163]" /> {post.readTime}
            </span>
          </div>
        </div>
      </div>
    </>
  );
};
