import React from "react";
import { Clock, User } from "lucide-react";
import type { BlogPost } from "@/features/public/data/blogData";

interface BlogPostMetaProps {
  post: BlogPost;
  showDate?: boolean;
}

export const BlogPostMeta: React.FC<BlogPostMetaProps> = ({
  post,
  showDate = false,
}) => {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[0.7rem] font-medium text-[#A3A3A3]">
      <span className="flex items-center gap-1.5">
        <User className="h-3.5 w-3.5 text-[#0066FF]" />
        {post.author}
      </span>
      <span className="flex items-center gap-1.5">
        <Clock className="h-3.5 w-3.5" />
        {post.readTime}
      </span>
      {showDate && (
        <>
          <span className="hidden h-1 w-1 rounded-full bg-[#0A0A0A]/20 sm:block" />
          <span>{post.date}</span>
        </>
      )}
    </div>
  );
};
