import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "@/features/public/data/blogData";
import { buildUnsplashSrcSet } from "@/shared/lib/image";
import { LazyImage } from "@/shared/ui/LazyImage";
import { BlogPostMeta } from "./BlogPostMeta";

interface BlogPostCardProps {
  post: BlogPost;
  delay?: number;
}

export const BlogPostCard: React.FC<BlogPostCardProps> = ({
  post,
  delay = 0,
}) => {
  return (
    <article
      data-reveal="fade-up"
      data-reveal-delay={String(delay)}
      className="group flex flex-col overflow-hidden rounded-[1.6rem] border border-[#0A0A0A]/10 bg-white transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1 hover:border-[#0A0A0A]/20 hover:shadow-[0_24px_60px_rgba(10, 10, 10,0.08)]"
    >
      <Link
        to={`/blog/${post.id}`}
        className="relative block aspect-[16/10] overflow-hidden bg-[#F6F6F6]"
      >
        <LazyImage
          src={post.image}
          srcSet={buildUnsplashSrcSet(post.image, [420, 640, 960])}
          sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 92vw"
          width={960}
          height={600}
          alt={post.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        {/* <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-wider text-[#0A0A0A] backdrop-blur-sm">
          {post.category}
        </span> */}
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <BlogPostMeta post={post} />
        <h2 className="public-h4 mt-3 text-[1.18rem] leading-snug">
          <Link
            to={`/blog/${post.id}`}
            className="transition-colors duration-300 group-hover:text-[#0066FF]"
          >
            {post.title}
          </Link>
        </h2>
        <p className="mt-2.5 flex-1 text-[0.82rem] leading-relaxed text-[#525252]">
          {post.snippet}
        </p>
        <Link
          to={`/blog/${post.id}`}
          className="site-link mt-5 text-[0.78rem] text-[#0066FF] hover:text-[#0052CC]"
        >
          Baca Selengkapnya
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
};
