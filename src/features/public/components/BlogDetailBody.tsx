import React from "react";
import { Tag } from "lucide-react";
import type { BlogPost } from "@/features/public/data/blogData";
import { buildUnsplashSrcSet } from "@/shared/lib/image";
import { LazyImage } from "@/shared/ui/LazyImage";

interface BlogDetailBodyProps {
  post: BlogPost;
}

const renderFormattedText = (text: string) =>
  text.split(/(\*\*[^*]+\*\*)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-[#0A0A0A]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });

export const BlogDetailBody: React.FC<BlogDetailBodyProps> = ({ post }) => {
  return (
    <>
      <div
        className="mt-8 overflow-hidden rounded-[1.75rem] border border-[#0A0A0A]/10 bg-[#0A0A0A] shadow-[0_24px_70px_rgba(10, 10, 10,0.12)]"
        data-reveal="zoom"
      >
        <LazyImage
          src={post.image}
          srcSet={buildUnsplashSrcSet(post.image, [640, 960, 1200])}
          sizes="(min-width: 1024px) 900px, 92vw"
          width={1200}
          height={675}
          alt={post.title}
          loading="eager"
          fetchPriority="high"
          className="h-[17rem] w-full object-cover sm:h-[25rem] lg:h-[30rem]"
        />
      </div>

      <div
        className="mx-auto mt-8 max-w-3xl rounded-[1.75rem] border border-[#0A0A0A]/10 bg-white p-6 shadow-[0_20px_60px_rgba(10, 10, 10,0.04)] sm:mt-10 sm:p-10"
        data-reveal="fade-up"
      >
        <div className="space-y-6">
          {post.content.map((paragraph, index) => {
            if (paragraph.startsWith("### ")) {
              return (
                <h2
                  key={index}
                  className="public-h3 border-t border-[#0A0A0A]/10 pt-7 text-[1.55rem] leading-tight first:border-t-0 first:pt-0"
                >
                  {paragraph.replace("### ", "")}
                </h2>
              );
            }
            return (
              <p
                key={index}
                className="whitespace-pre-line text-[0.94rem] leading-[1.85] text-[#262626] sm:text-base"
              >
                {renderFormattedText(paragraph)}
              </p>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-[#0A0A0A]/10 pt-6">
          <span className="flex items-center gap-1.5 text-[0.72rem] font-semibold text-[#A3A3A3]">
            <Tag className="h-3.5 w-3.5" /> Topik:
          </span>
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[#F6F6F6] px-3 py-1 text-[0.7rem] font-medium text-[#525252] transition-colors duration-300 hover:bg-[#EBF3FF] hover:text-[#0066FF]"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </>
  );
};
