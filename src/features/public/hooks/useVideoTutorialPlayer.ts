import { useEffect, useRef, useState } from "react";
import {
  CHAPTERS,
  TOTAL_DURATION,
} from "@/features/public/data/videoChapters";

export const useVideoTutorialPlayer = () => {
  const [isActive, setIsActive] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [activeChapterIndex, setActiveChapterIndex] = useState<number>(0);
  const [volume, setVolume] = useState<number>(80);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  const scrubberRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | null = null;
    if (isActive && isPlaying) {
      timer = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= TOTAL_DURATION) {
            setIsPlaying(false);
            return TOTAL_DURATION;
          }
          const next = prev + 1;
          if (next >= 150) {
            setActiveChapterIndex(3);
          } else if (next >= 100) {
            setActiveChapterIndex(2);
          } else if (next >= 50) {
            setActiveChapterIndex(1);
          } else {
            setActiveChapterIndex(0);
          }
          return next;
        });
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isActive, isPlaying]);

  const activateVideoPlayer = () => {
    setIsActive(true);
    setIsPlaying(true);
  };

  const resetToWireframeIdle = () => {
    setIsActive(false);
    setIsPlaying(false);
    setCurrentTime(0);
    setActiveChapterIndex(0);
  };

  const toggleActivePlayback = () => {
    if (currentTime >= TOTAL_DURATION) {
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
    setCurrentTime(newTime);

    if (newTime >= 150) {
      setActiveChapterIndex(3);
    } else if (newTime >= 100) {
      setActiveChapterIndex(2);
    } else if (newTime >= 50) {
      setActiveChapterIndex(1);
    } else {
      setActiveChapterIndex(0);
    }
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
