import React from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import {
  CHAPTERS,
  TOTAL_DURATION,
} from "@/features/public/data/videoChapters";
import type { VideoTutorialPlayerState } from "@/features/public/hooks/useVideoTutorialPlayer";

interface VideoPlayerControlsProps {
  player: VideoTutorialPlayerState;
}

export const VideoPlayerControls: React.FC<VideoPlayerControlsProps> = ({
  player,
}) => {
  const {
    isPlaying,
    currentTime,
    activeChapterIndex,
    volume,
    isMuted,
    scrubberRef,
    progressPercent,
    toggleActivePlayback,
    toggleVideoMute,
    selectTutorialChapter,
    formatTime,
    handleScrubberClick,
    setVolumeValue,
  } = player;

  return (
    <div className="relative z-20 bg-gradient-to-t from-black via-black/90 to-transparent px-3.5 sm:px-7 pb-3 sm:pb-6 pt-4 sm:pt-6 space-y-2.5 sm:space-y-3 shrink-0">
      <div className="flex items-center gap-2 sm:gap-3">
        <span
          id="video-time-current"
          className="text-[10px] sm:text-[11px] font-mono text-neutral-300 w-9 sm:w-10 text-right"
        >
          {formatTime(currentTime)}
        </span>
        <div
          id="video-scrubber-bar"
          ref={scrubberRef}
          onClick={handleScrubberClick}
          className="relative flex-1 h-1.5 sm:h-2 bg-white/20 rounded-full cursor-pointer group py-1"
        >
          <div
            id="video-scrubber-fill"
            className="h-full bg-[#84C163] rounded-full transition-[width] duration-150"
            style={{ width: `${progressPercent}%` }}
          />
          <div
            id="video-scrubber-dot"
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-white shadow-md shadow-black/50 scale-90 group-hover:scale-125 transition-transform"
            style={{ left: `${progressPercent}%` }}
          />
        </div>
        <span
          id="video-time-total"
          className="text-[10px] sm:text-[11px] font-mono text-neutral-400 w-9 sm:w-10"
        >
          {formatTime(TOTAL_DURATION)}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            id="btn-toggle-play"
            onClick={toggleActivePlayback}
            aria-label="Play atau Pause"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white text-neutral-900 hover:bg-neutral-200 flex items-center justify-center transition-colors cursor-pointer shadow-md"
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 fill-current" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
            )}
          </button>

          <button
            onClick={toggleVideoMute}
            aria-label="Mute atau Unmute"
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-3.5 h-3.5" />
            ) : (
              <Volume2 className="w-3.5 h-3.5" />
            )}
          </button>

          <input
            id="active-volume-range"
            type="range"
            min="0"
            max="100"
            value={isMuted ? 0 : volume}
            onChange={(e) => setVolumeValue(Number(e.target.value))}
            aria-label="Volume"
            className="hidden sm:block w-16 sm:w-20 accent-[#84C163] cursor-pointer h-1 bg-white/25 rounded-lg"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full py-0.5">
          {CHAPTERS.map((chap, idx) => {
            const isSelected = activeChapterIndex === idx;
            return (
              <button
                key={chap.id}
                onClick={() => selectTutorialChapter(idx)}
                data-chapter={idx}
                className={`chapter-pill px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold transition-all cursor-pointer shrink-0 ${
                  isSelected
                    ? "bg-white text-neutral-900 shadow-md font-bold scale-105"
                    : "bg-white/10 text-neutral-300 hover:bg-white/20"
                }`}
              >
                {chap.pillTitle}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
