import React from "react";
import { Link } from "react-router-dom";
import { Clock } from "lucide-react";
import type { BlogPost } from "@/features/public/data/blogData";
import { buildUnsplashSrcSet } from "@/shared/lib/image";
import { LazyImage } from "@/shared/ui/LazyImage";

interface BlogRelatedPostsProps {
  relatedPosts: BlogPost[];
}

export const BlogRelatedPosts: React.FC<BlogRelatedPostsProps> = ({
  relatedPosts,
}) => {
  return (
    <section className="border-t border-[#0A0A0A]/10 pt-10" data-reveal="fade-up">
      <span className="public-eyebrow text-[#0066FF]">Baca Juga</span>
      <h2 className="public-h3 mt-3">Artikel Terkait Lainnya</h2>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {relatedPosts.map((rel) => (
          <Link
            key={rel.id}
            to={`/blog/${rel.id}`}
            className="group flex gap-4 rounded-[1.4rem] border border-[#0A0A0A]/10 bg-white p-4 transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-0.5 hover:border-[#0A0A0A]/20 hover:shadow-[0_20px_50px_rgba(10, 10, 10,0.07)]"
          >
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-[1rem] bg-[#F6F6F6] sm:h-28 sm:w-28">
              <LazyImage
                src={rel.image}
                srcSet={buildUnsplashSrcSet(rel.image, [240, 360, 480])}
                sizes="112px"
                width={480}
                height={480}
                alt={rel.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
            </div>
            <span className="flex min-w-0 flex-col justify-center">
              <span className="public-eyebrow text-[#0066FF]">
                {rel.category}
              </span>
              <span className="mt-2 line-clamp-2 font-display text-[0.92rem] font-semibold leading-snug text-[#0A0A0A] transition-colors group-hover:text-[#0066FF]">
                {rel.title}
              </span>
              <span className="mt-2 flex items-center gap-1.5 text-[0.68rem] text-[#A3A3A3]">
                <Clock className="h-3 w-3" /> {rel.readTime}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
};
