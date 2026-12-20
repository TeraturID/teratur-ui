import { useEffect, useRef, useState } from "react";
import {
  CHAPTERS,
  TOTAL_DURATION,
} from "@/features/public/data/videoChapters";
import { usePageVisible } from "@/shared/hooks/usePageVisible";

const chapterForTime = (time: number): number => {
  if (time >= 150) return 3;
  if (time >= 100) return 2;
  if (time >= 50) return 1;
  return 0;
};

export const useVideoTutorialPlayer = (inView = true) => {
  const [isActive, setIsActive] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [activeChapterIndex, setActiveChapterIndex] = useState<number>(0);
  const [volume, setVolume] = useState<number>(80);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const pageVisible = usePageVisible();

  const scrubberRef = useRef<HTMLDivElement>(null);
  const currentTimeRef = useRef<number>(0);

  useEffect(() => {
    if (!isActive || !isPlaying || !pageVisible || !inView) return;
    const timer = window.setInterval(() => {
      const next = Math.min(currentTimeRef.current + 1, TOTAL_DURATION);
      currentTimeRef.current = next;
      setCurrentTime(next);
      setActiveChapterIndex(chapterForTime(next));
      if (next >= TOTAL_DURATION) setIsPlaying(false);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isActive, isPlaying, pageVisible, inView]);

  const activateVideoPlayer = () => {
    setIsActive(true);
    setIsPlaying(true);
  };

  const resetToWireframeIdle = () => {
    currentTimeRef.current = 0;
    setIsActive(false);
    setIsPlaying(false);
    setCurrentTime(0);
    setActiveChapterIndex(0);
  };

  const toggleActivePlayback = () => {
    if (currentTime >= TOTAL_DURATION) {
      currentTimeRef.current = 0;
      setCurrentTime(0);
      setActiveChapterIndex(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const toggleVideoMute = () => {
    setIsMuted((prev) => !prev);
  };

  const selectTutorialChapter = (index: number) => {
    setActiveChapterIndex(index);
    const targetChapter = CHAPTERS[index];
    if (targetChapter) {
      currentTimeRef.current = targetChapter.startTime;
      setCurrentTime(targetChapter.startTime);
    }
    if (!isPlaying) {
      setIsPlaying(true);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const handleScrubberClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrubberRef.current) return;
    const rect = scrubberRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    const newTime = Math.floor(ratio * TOTAL_DURATION);
    currentTimeRef.current = newTime;
    setCurrentTime(newTime);
    setActiveChapterIndex(chapterForTime(newTime));
  };

  const setVolumeValue = (value: number) => {
    setVolume(value);
    if (isMuted) setIsMuted(false);
  };

  const progressPercent = Math.min(
    100,
    Math.max(0, (currentTime / TOTAL_DURATION) * 100)
  );

  const currentChapter = CHAPTERS[activeChapterIndex] || CHAPTERS[0];

  return {
    isActive,
    isPlaying,
    currentTime,
    activeChapterIndex,
    volume,
    isMuted,
    scrubberRef,
    currentChapter,
    progressPercent,
    activateVideoPlayer,
    resetToWireframeIdle,
    toggleActivePlayback,
    toggleVideoMute,
    selectTutorialChapter,
    formatTime,
    handleScrubberClick,
    setVolumeValue,
  };
};

export type VideoTutorialPlayerState = ReturnType<
  typeof useVideoTutorialPlayer
>;
