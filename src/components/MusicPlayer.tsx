"use client";

import { Disc3, Pause } from "lucide-react";

interface MusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export function MusicPlayer({ isPlaying, onToggle }: MusicPlayerProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? "Jeda musik latar" : "Putar musik latar"}
      aria-pressed={isPlaying}
      className="fixed bottom-5 right-5 z-40 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#C8A96A]/70 bg-[#0B1913]/90 text-[#DFC896] shadow-[0_12px_28px_rgba(4,10,7,0.65)] backdrop-blur-sm transition-[transform,border-color,background-color] duration-200 hover:scale-105 hover:border-[#DFC896] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFC896]"
    >
      {isPlaying ? (
        <Disc3 className="animate-vinyl-spin h-6 w-6" aria-hidden="true" />
      ) : (
        <Pause className="h-5 w-5" aria-hidden="true" />
      )}
    </button>
  );
}
