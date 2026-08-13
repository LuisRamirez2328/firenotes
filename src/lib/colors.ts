import type { NoteColor } from "./types";

export const NOTE_COLORS: NoteColor[] = ["green", "sky", "amber", "violet", "red"];

export const NOTE_COLOR_STYLES: Record<NoteColor, { dot: string; swatch: string; border: string }> = {
  green: {
    dot: "bg-[#22c55e]",
    swatch: "bg-[#22c55e]",
    border: "border-[#22c55e]/25 hover:border-[#22c55e]/60",
  },
  sky: {
    dot: "bg-[#38bdf8]",
    swatch: "bg-[#38bdf8]",
    border: "border-[#38bdf8]/25 hover:border-[#38bdf8]/60",
  },
  amber: {
    dot: "bg-[#fbbf24]",
    swatch: "bg-[#fbbf24]",
    border: "border-[#fbbf24]/25 hover:border-[#fbbf24]/60",
  },
  violet: {
    dot: "bg-[#a78bfa]",
    swatch: "bg-[#a78bfa]",
    border: "border-[#a78bfa]/25 hover:border-[#a78bfa]/60",
  },
  red: {
    dot: "bg-[#f87171]",
    swatch: "bg-[#f87171]",
    border: "border-[#f87171]/25 hover:border-[#f87171]/60",
  },
};
