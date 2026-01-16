import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { loadRecentSearches, saveRecentSearches } from "@/storage/recentSearches";
import type { RecentSearchItem } from "@/types/recent";

type RecentContextValue = {
  items: RecentSearchItem[];
  add: (term: string) => void;
  remove: (term: string) => void;
  clear: () => void;
};

const RecentContext = createContext<RecentContextValue | undefined>(undefined);

function normalize(term: string) {
  return term.trim().replace(/\s+/g, " ");
}

export function RecentSearchesProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [items, setItems] = useState<RecentSearchItem[]>([]);

  useEffect(() => {
    (async () => {
      const data = await loadRecentSearches();
      setItems(data);
    })();
  }, []);

  useEffect(() => {
    saveRecentSearches(items).catch(() => {});
  }, [items]);

  const add = useCallback((term: string) => {
    const t = normalize(term);
    if (!t) return;

    setItems((prev) => {
      const filtered = prev.filter(
        (x) => x.term.toLowerCase() !== t.toLowerCase()
      );
      const next = [{ term: t, at: Date.now() }, ...filtered];
      return next.slice(0, 12);
    });
  }, []);

  const remove = useCallback((term: string) => {
    const t = normalize(term);
    setItems((prev) =>
      prev.filter((x) => x.term.toLowerCase() !== t.toLowerCase())
    );
  }, []);

  const clear = useCallback(() => {
    setItems([]);
  }, []);

  const value = useMemo<RecentContextValue>(
    () => ({ items, add, remove, clear }),
    [items, add, remove, clear]
  );

  return (
    <RecentContext.Provider value={value}>{children}</RecentContext.Provider>
  );
}

export function useRecentSearches() {
  const ctx = useContext(RecentContext);
  if (!ctx)
    throw new Error(
      "useRecentSearches deve ser usado dentro de RecentSearchesProvider"
    );
  return ctx;
}
