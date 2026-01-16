import AsyncStorage from "@react-native-async-storage/async-storage";
import { Track } from "@/types/track";

const KEY = "@spotify_clone:liked_v1";

export async function loadLiked(): Promise<Record<string, Track>> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, Track>;
  } catch {
    return {};
  }
}

export async function saveLiked(map: Record<string, Track>) {
  await AsyncStorage.setItem(KEY, JSON.stringify(map));
}
