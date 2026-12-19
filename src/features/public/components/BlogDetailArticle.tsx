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
    <article className="bg-[#f7f6f5] pb-[clamp(4rem,7vw,7rem)] pt-[7.5rem] sm:pt-[8.5rem]">
      <div className="public-container">
        <div className="mx-auto max-w-5xl">
          <BlogDetailHeader post={post} onBack={onBack} />
          <BlogDetailBody post={post} />
        </div>
        <div className="mx-auto mt-14 max-w-5xl">
          <BlogDetailCtaBanner />
        </div>
        <div className="mx-auto mt-14 max-w-5xl">
          <BlogRelatedPosts relatedPosts={relatedPosts} />
        </div>
      </div>
    </article>
  );
};
