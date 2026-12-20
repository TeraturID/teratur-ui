import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "@/features/public/data/blogData";
import { buildUnsplashSrcSet } from "@/shared/lib/image";
import { LazyImage } from "@/shared/ui/LazyImage";
import { BlogPostMeta } from "./BlogPostMeta";

interface BlogFeaturedPostProps {
  post: BlogPost;
}

export const BlogFeaturedPost: React.FC<BlogFeaturedPostProps> = ({ post }) => {
  return (
    <article
      data-reveal="fade-up"
      className="group grid overflow-hidden rounded-[2rem] border border-[#0A0A0A]/10 bg-white lg:grid-cols-12"
    >
      <Link
        to={`/blog/${post.id}`}
        className="relative block overflow-hidden lg:order-2 lg:col-span-7"
      >
        <LazyImage
          src={post.image}
          srcSet={buildUnsplashSrcSet(post.image, [640, 960, 1200])}
          sizes="(min-width: 1024px) 58vw, 92vw"
          width={1200}
          height={675}
          alt={post.title}
          loading="eager"
          fetchPriority="high"
          className="h-64 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:h-[22rem] lg:h-full lg:min-h-[26rem]"
        />
        <span className="absolute left-5 top-5 rounded-full bg-white/95 px-3 py-1 text-[0.64rem] font-semibold uppercase tracking-wider text-[#0A0A0A] backdrop-blur-sm">
          Artikel Pilihan
        </span>
      </Link>

      <div className="flex flex-col justify-between p-6 sm:p-9 lg:order-1 lg:col-span-5 lg:p-10">
        <div>
          <span className="public-eyebrow text-[#0066FF]">{post.category}</span>
          <BlogPostMeta post={post} showDate />
          <h2 className="public-h3 mt-4 text-[1.8rem] leading-[1.08] sm:text-[2.2rem]">
            <Link
              to={`/blog/${post.id}`}
              className="transition-colors duration-300 group-hover:text-[#0066FF]"
            >
              {post.title}
            </Link>
          </h2>
          <p className="mt-4 text-[0.88rem] leading-relaxed text-[#525252]">
            {post.snippet}
          </p>
        </div>

        <Link
          to={`/blog/${post.id}`}
          className="site-link mt-8 text-[#0066FF] hover:text-[#0052CC]"
        >
          Baca Selengkapnya
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
};
