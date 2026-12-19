import React from "react";
import { RotateCcw } from "lucide-react";
import type { ChapterData } from "@/features/public/data/videoChapters";
import { VideoChapterPreview } from "./VideoChapterPreview";

interface VideoActiveStageProps {
  isPlaying: boolean;
  currentChapter: ChapterData;
  onReset: () => void;
}

export const VideoActiveStage: React.FC<VideoActiveStageProps> = ({
  isPlaying,
  currentChapter,
  onReset,
}) => {
  return (
    <>
      <div className="relative z-20 flex items-center justify-between gap-3 px-3.5 sm:px-7 pt-3 sm:pt-6 shrink-0">
        <div className="flex items-center gap-2.5 bg-white/[0.06] backdrop-blur-md border border-white/10 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full">
          <span
            id="player-status-dot"
            className={`w-2 h-2 rounded-full ${
              isPlaying ? "bg-emerald-400 animate-pulse" : "bg-amber-400"
            }`}
          />
          <span
            id="player-chapter-label"
            className="text-[11px] sm:text-xs font-semibold text-neutral-200 truncate max-w-[190px] sm:max-w-none"
          >
            {currentChapter.chapterTitle}
          </span>
        </div>

        <button
          onClick={onReset}
          title="Kembali ke tampilan awal"
          className="px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-white/[0.06] hover:bg-white/15 backdrop-blur-md border border-white/10 text-[11px] sm:text-xs font-semibold text-neutral-200 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
        >
          <RotateCcw className="w-3 h-3 text-neutral-300" />
          <span>Tutup Video</span>
        </button>
      </div>

      <div className="relative flex-1 flex items-center justify-center px-3 sm:px-8 my-1 sm:my-2 overflow-hidden min-h-0">
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div
          id="tutorial-visual-stage"
          className="relative w-full max-w-2xl bg-neutral-900/95 backdrop-blur-md border border-white/10 rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-2xl transition-all"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/90" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
              <span
                id="demo-file-name"
                className="ml-2 text-[10px] sm:text-xs font-mono text-neutral-300"
              >
                {currentChapter.fileName}
              </span>
            </div>
            <span
              id="demo-step-badge"
              className="text-[10px] sm:text-[11px] font-mono px-2 sm:px-2.5 py-0.5 rounded-md bg-white/10 text-neutral-200 font-bold"
            >
              {currentChapter.stepBadge}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
            <div className="sm:col-span-7 bg-black/85 border border-white/5 rounded-xl p-2.5 sm:p-3 font-mono text-[10px] sm:text-xs leading-relaxed text-neutral-300 overflow-x-auto max-h-28 sm:max-h-36">
              <pre
                id="demo-code-block"
                className="text-emerald-300 whitespace-pre"
              >
                {currentChapter.codeSnippet}
              </pre>
            </div>

            <VideoChapterPreview previewType={currentChapter.previewType} />
          </div>

          <p
            id="demo-caption-text"
            className="mt-2.5 text-center text-[11px] sm:text-xs text-neutral-200 font-medium line-clamp-2"
          >
            {currentChapter.caption}
          </p>
        </div>
      </div>
    </>
  );
};
