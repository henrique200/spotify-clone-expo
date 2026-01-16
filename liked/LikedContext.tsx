import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { Track } from "@/types/track";
import { loadLiked, saveLiked } from "@/storage/liked";

type LikedContextValue = {
  likedMap: Record<string, Track>;
  likedList: Track[];
  isLiked: (trackId?: string | null) => boolean;
  toggleLike: (track: Track) => void;
  clearAll: () => void;
};

const LikedContext = createContext<LikedContextValue | undefined>(undefined);

export function LikedProvider({ children }: { children: ReactNode }) {
  const [likedMap, setLikedMap] = useState<Record<string, Track>>({});

  useEffect(() => {
    (async () => {
      const data = await loadLiked();
      setLikedMap(data);
    })();
  }, []);

  useEffect(() => {
    saveLiked(likedMap).catch(() => {});
  }, [likedMap]);

  const likedList = useMemo(() => {
    return Object.values(likedMap).sort((a, b) =>
      a.title.localeCompare(b.title)
    );
  }, [likedMap]);

  const isLiked = (trackId?: string | null) => {
    if (!trackId) return false;
    return Boolean(likedMap[trackId]);
  };

  const toggleLike = (track: Track) => {
    setLikedMap((prev) => {
      const copy = { ...prev };
      if (copy[track.id]) delete copy[track.id];
      else copy[track.id] = track;
      return copy;
    });
  };

  const clearAll = () => setLikedMap({});

  const value = useMemo<LikedContextValue>(
    () => ({ likedMap, likedList, isLiked, toggleLike, clearAll }),
    [likedMap, likedList]
  );

  return (
    <LikedContext.Provider value={value}>{children}</LikedContext.Provider>
  );
}

export function useLiked() {
  const ctx = useContext(LikedContext);
  if (!ctx) throw new Error("useLiked deve ser usado dentro de LikedProvider");
  return ctx;
}
