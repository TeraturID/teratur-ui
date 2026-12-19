import React from "react";
import type { BlogPost } from "@/features/public/data/blogData";
import { BlogDetailHeader } from "./BlogDetailHeader";
import { BlogDetailBody } from "./BlogDetailBody";
import { BlogDetailCtaBanner } from "./BlogDetailCtaBanner";
import { BlogRelatedPosts } from "./BlogRelatedPosts";

interface BlogDetailArticleProps {
  post: BlogPost;
  relatedPosts: BlogPost[];
  onBack: () => void;
}

export const BlogDetailArticle: React.FC<BlogDetailArticleProps> = ({
  post,
  relatedPosts,
  onBack,
}) => {
  return (
    <article className="pt-2 sm:pt-4 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <BlogDetailHeader post={post} onBack={onBack} />
        <BlogDetailBody post={post} />
        <BlogDetailCtaBanner />
        <BlogRelatedPosts relatedPosts={relatedPosts} />
      </div>
    </article>
  );
};
