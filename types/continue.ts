import type { Track } from "@/types/track";

export type ContinueState = {
  track: Track;
  positionMs: number;
  savedAt: number;
};
