import AsyncStorage from "@react-native-async-storage/async-storage";
import type { RecentSearchItem } from "@/types/recent";

const KEY = "@spotify_clone:recent_searches_v1";

export async function loadRecentSearches(): Promise<RecentSearchItem[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return [];
    return JSON.parse(raw) as RecentSearchItem[];
  } catch {
    return [];
  }
}

export async function saveRecentSearches(items: RecentSearchItem[]) {
  await AsyncStorage.setItem(KEY, JSON.stringify(items));
}
