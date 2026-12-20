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
        className="flex flex-col-reverse gap-3 text-[0.72rem] font-medium text-[#525252] sm:flex-row sm:items-center sm:justify-between"
        data-reveal="fade-down"
      >
        <button
          onClick={onBack}
          className="flex w-fit items-center gap-1.5 font-semibold text-[#0A0A0A] transition-colors duration-200 hover:text-[#0066FF]"
        >
          <ArrowLeft className="h-4 w-4" /> Kembali ke Daftar Artikel
        </button>
        <div className="flex items-center gap-1.5">
          <Link
            to={ROUTES.LANDING}
            className="transition-colors hover:text-[#0066FF]"
          >
            Beranda
          </Link>
          <ChevronRight className="h-3 w-3 text-[#0A0A0A]/25" />
          <Link
            to={ROUTES.BLOG}
            className="transition-colors hover:text-[#0066FF]"
          >
            Blog
          </Link>
          <ChevronRight className="h-3 w-3 text-[#0A0A0A]/25" />
          <span className="max-w-[150px] truncate font-semibold text-[#0A0A0A]">
            {post.category}
          </span>
        </div>
      </div>

      <div className="mt-10" data-reveal="fade-up">
        <span className="inline-flex rounded-full border border-[#0066FF]/20 bg-[#0066FF]/[0.07] px-3.5 py-1 public-eyebrow text-[#0066FF]">
          {post.category}
        </span>

        <h1 className="public-h2 mt-4 max-w-4xl">{post.title}</h1>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-y border-[#0A0A0A]/10 py-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0A0A0A] text-[0.8rem] font-semibold text-[#48C92B]">
              {post.author[0]}
            </span>
            <span>
              <span className="block text-[0.8rem] font-semibold text-[#0A0A0A]">
                {post.author}
              </span>
              <span className="mt-0.5 block text-[0.68rem] text-[#525252]">
                {post.authorRole}
              </span>
            </span>
          </div>

          <div className="flex items-center gap-4 text-[0.72rem] font-medium text-[#525252]">
            <span>{post.date}</span>
            <span className="h-1 w-1 rounded-full bg-[#0A0A0A]/20" />
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#0066FF]" />
              {post.readTime}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
