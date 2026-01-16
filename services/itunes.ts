import axios from "axios";
import { Track } from "@/types/track";

type ITunesResult = {
  trackId: number;
  trackName: string;
  artistName: string;
  artworkUrl100?: string;
  previewUrl?: string;
};

export async function searchTracks(term: string, limit = 25): Promise<Track[]> {
  const q = term.trim();
  if (!q) return [];

  const res = await axios.get<{ results: ITunesResult[] }>(
    "https://itunes.apple.com/search",
    {
      params: {
        term: q,
        entity: "song",
        limit,
      },
    }
  );

  return (res.data.results || [])
    .filter((r) => Boolean(r.previewUrl))
    .map((r) => ({
      id: String(r.trackId),
      title: r.trackName,
      artist: r.artistName,
      artworkUrl: (r.artworkUrl100 || "").replace("100x100", "600x600"),
      previewUrl: r.previewUrl!,
    }));
}
