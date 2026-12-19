import React from "react";
import { Link } from "react-router-dom";
import type { BlogPost } from "@/features/public/data/blogData";

interface BlogRelatedPostsProps {
  relatedPosts: BlogPost[];
}

export const BlogRelatedPosts: React.FC<BlogRelatedPostsProps> = ({
  relatedPosts,
}) => {
  return (
    <div className="space-y-6 pt-6">
      <h3 className="text-2xl font-black text-slate-900">
        Artikel Terkait Lainnya
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {relatedPosts.map((rel) => (
          <Link
            key={rel.id}
            to={`/blog/${rel.id}`}
            className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md hover:border-[#84C163] transition flex gap-4 group"
          >
            <img
              src={rel.image}
              alt={rel.title}
              className="w-24 h-24 rounded-xl object-cover shrink-0 group-hover:scale-105 transition"
            />
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-[#84C163] uppercase">
                {rel.category}
              </span>
              <h4 className="text-sm font-extrabold text-slate-900 leading-snug group-hover:text-[#84C163] line-clamp-2">
                {rel.title}
              </h4>
              <p className="text-[11px] text-slate-400">{rel.readTime}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
