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
    <header>
      <div
        className="flex flex-col-reverse gap-3 text-[0.72rem] font-medium text-[#737373] sm:flex-row sm:items-center sm:justify-between"
        data-reveal="fade-down"
      >
        <button
          onClick={onBack}
          className="flex w-fit items-center gap-1.5 font-semibold text-[#030303] transition-colors duration-200 hover:text-[#006aff]"
        >
          <ArrowLeft className="h-4 w-4" /> Kembali ke Daftar Artikel
        </button>
        <div className="flex items-center gap-1.5">
          <Link
            to={ROUTES.LANDING}
            className="transition-colors hover:text-[#006aff]"
          >
            Beranda
          </Link>
          <ChevronRight className="h-3 w-3 text-black/25" />
          <Link
            to={ROUTES.BLOG}
            className="transition-colors hover:text-[#006aff]"
          >
            Blog
          </Link>
          <ChevronRight className="h-3 w-3 text-black/25" />
          <span className="max-w-[150px] truncate font-semibold text-[#030303]">
            {post.category}
          </span>
        </div>
      </div>

      <div className="mt-10" data-reveal="fade-up">
        <span className="inline-flex rounded-full border border-[#006aff]/20 bg-[#006aff]/[0.07] px-3.5 py-1 public-eyebrow text-[#006aff]">
          {post.category}
        </span>

        <h1 className="public-h2 mt-4 max-w-4xl">{post.title}</h1>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-y border-black/10 py-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#030303] text-[0.8rem] font-semibold text-[#84c163]">
              {post.author[0]}
            </span>
            <span>
              <span className="block text-[0.8rem] font-semibold text-[#030303]">
                {post.author}
              </span>
              <span className="mt-0.5 block text-[0.68rem] text-[#737373]">
                {post.authorRole}
              </span>
            </span>
          </div>

          <div className="flex items-center gap-4 text-[0.72rem] font-medium text-[#737373]">
            <span>{post.date}</span>
            <span className="h-1 w-1 rounded-full bg-black/20" />
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#006aff]" />
              {post.readTime}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
