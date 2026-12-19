import React from "react";
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import { VideoTutorialPlayer } from "./VideoTutorialPlayer";

interface VideoTutorialSectionProps {
  showSectionHeader?: boolean;
  standalone?: boolean;
  className?: string;
}

export const VideoTutorialSection: React.FC<VideoTutorialSectionProps> = ({
  showSectionHeader = true,
  standalone = false,
  className = "",
}) => {
  return (
    <section
      id="video-tutorial-section"
      className={` py-12 sm:py-16 lg:py-20 px-4 sm:px-8 lg:px-12 my-6 sm:my-10 ${className}`}
      data-reveal="fade-up"
    >
      <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
        {showSectionHeader && (
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Pelajari Cara Kerja Teratur Lebih Mudah &amp; Interaktif
            </h2>

            <p className="text-xs sm:text-sm md:text-base text-slate-600 font-medium leading-relaxed">
              Mengatur keuangan dan pos dengan teratur.id
            </p>
          </div>
        )}

        <VideoTutorialPlayer />

        {!standalone && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 text-xs text-slate-500 font-medium">
            <p className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#84C163]" />
              Tutorial diperbarui untuk Teratur versi 2.4 F&amp;B Edition
            </p>
            <Link
              to={ROUTES.TUTORIAL}
              className="text-[#72ad52] hover:text-[#5e9241] font-semibold flex items-center gap-1 group transition-colors"
            >
              <span>Buka Halaman Panduan Lengkap</span>
              <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
