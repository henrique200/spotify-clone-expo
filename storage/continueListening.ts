import AsyncStorage from "@react-native-async-storage/async-storage";
import type { ContinueState } from "@/types/continue";

const KEY = "@spotify_clone:continue_listening_v1";

export async function loadContinue(): Promise<ContinueState | null> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw) as ContinueState;
  } catch {
    return null;
  }
}

export async function saveContinue(state: ContinueState) {
  await AsyncStorage.setItem(KEY, JSON.stringify(state));
}

export async function clearContinue() {
  await AsyncStorage.removeItem(KEY);
}
