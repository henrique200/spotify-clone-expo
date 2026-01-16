import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import {
  useAudioPlayer,
  useAudioPlayerStatus,
  setAudioModeAsync,
} from "expo-audio";

import { Track } from "@/types/track";
import { saveContinue } from "@/storage/continueListening";

type PlayerState = {
  track: Track | null;
  isPlaying: boolean;
  positionMs: number;
  durationMs: number;
  isBuffering: boolean;

  queue: Track[];
  queueIndex: number;

  isMiniPlayerVisible: boolean;
};

type PlayerActions = {
  playTrack: (track: Track, list?: Track[]) => Promise<void>;
  togglePlayPause: () => Promise<void>;
  seekTo: (positionMs: number) => Promise<void>;
  stop: () => Promise<void>;
  closePlayer: () => Promise<void>;

  next: () => Promise<void>;
  prev: () => Promise<void>;
  setQueue: (list: Track[], startIndex: number) => void;

  hideMiniPlayer: () => void;
  showMiniPlayer: () => void;
};

type PlayerContextValue = PlayerState & PlayerActions;

const PlayerContext = createContext<PlayerContextValue | undefined>(undefined);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const player = useAudioPlayer(null, {
    updateInterval: 250,
    downloadFirst: true,
  });
  const status = useAudioPlayerStatus(player);

  const [track, setTrack] = useState<Track | null>(null);

  const [queue, setQueueState] = useState<Track[]>([]);
  const [queueIndex, setQueueIndex] = useState(-1);

  const [isMiniPlayerVisible, setMiniPlayerVisible] = useState(true);

  const trackRef = useRef<Track | null>(null);
  const queueRef = useRef<Track[]>([]);
  const queueIndexRef = useRef<number>(-1);

  const positionMsRef = useRef(0);
  const lastPersistRef = useRef(0);

  const lastFinishTrackIdRef = useRef<string | number | null>(null);

  useEffect(() => {
    trackRef.current = track;

    lastFinishTrackIdRef.current = null;
  }, [track]);

  useEffect(() => {
    queueRef.current = queue;
  }, [queue]);

  useEffect(() => {
    queueIndexRef.current = queueIndex;
  }, [queueIndex]);

  const isLoaded = Boolean(status?.isLoaded);
  const isPlaying = Boolean(status?.playing);
  const isBuffering = Boolean(status?.isBuffering);

  const positionMs = Math.max(0, Math.floor((status?.currentTime ?? 0) * 1000));
  const durationMs = Math.max(0, Math.floor((status?.duration ?? 0) * 1000));

  useEffect(() => {
    positionMsRef.current = positionMs;
  }, [positionMs]);

  useEffect(() => {
    setAudioModeAsync({
      playsInSilentMode: true,
      allowsRecording: false,
      shouldPlayInBackground: false,
      interruptionMode: "duckOthers",
      shouldRouteThroughEarpiece: false,
    }).catch(() => {});
  }, []);

  const setQueue = useCallback((list: Track[], startIndex: number) => {
    setQueueState(list);
    setQueueIndex(startIndex);
    queueRef.current = list;
    queueIndexRef.current = startIndex;
  }, []);

  const unload = useCallback(async () => {
    try {
      player.pause();
      await player.seekTo(0);
      player.replace(null);
    } catch {}
  }, [player]);

  const safeLoadAndPlay = useCallback(
    async (t: Track) => {
      await unload();

      trackRef.current = t;
      setTrack(t);

      player.replace(t.previewUrl);
      player.play();
    },
    [player, unload]
  );

  const seekTo = useCallback(
    async (ms: number) => {
      if (!isLoaded) return;

      const durMs = durationMs > 0 ? durationMs : ms;
      const clamped = Math.max(0, Math.min(ms, durMs));
      await player.seekTo(clamped / 1000);
    },
    [player, isLoaded, durationMs]
  );

  const next = useCallback(async () => {
    const list = queueRef.current;
    const idx = queueIndexRef.current;

    if (!list.length) return;
    const ni = idx + 1;
    if (ni >= list.length) return;

    queueIndexRef.current = ni;
    setQueueIndex(ni);

    await safeLoadAndPlay(list[ni]);
  }, [safeLoadAndPlay]);

  const prev = useCallback(async () => {
    if (positionMsRef.current > 2500) {
      await seekTo(0);
      return;
    }

    const list = queueRef.current;
    const idx = queueIndexRef.current;

    if (!list.length) return;
    const pi = idx - 1;
    if (pi < 0) return;

    queueIndexRef.current = pi;
    setQueueIndex(pi);

    await safeLoadAndPlay(list[pi]);
  }, [seekTo, safeLoadAndPlay]);

  const togglePlayPause = useCallback(async () => {
    if (!isLoaded) return;

    if (player.playing) player.pause();
    else player.play();
  }, [player, isLoaded]);

  const playTrack = useCallback(
    async (t: Track, list?: Track[]) => {
      setMiniPlayerVisible(true);

      if (list && list.length) {
        const idx = list.findIndex((x) => x.id === t.id);
        const start = idx >= 0 ? idx : 0;
        setQueue(list, start);
      } else {
        const currentQueue = queueRef.current;

        if (!currentQueue.length) {
          setQueue([t], 0);
        } else {
          const idx = currentQueue.findIndex((x) => x.id === t.id);
          if (idx >= 0) {
            queueIndexRef.current = idx;
            setQueueIndex(idx);
          } else {
            setQueue([t], 0);
          }
        }
      }

      const currentTrack = trackRef.current;
      if (currentTrack?.id === t.id && isLoaded) {
        await togglePlayPause();
        return;
      }

      await safeLoadAndPlay(t);
    },
    [isLoaded, safeLoadAndPlay, setQueue, togglePlayPause]
  );

  const stop = useCallback(async () => {
    await unload();
  }, [unload]);

  const closePlayer = useCallback(async () => {
    await stop();

    trackRef.current = null;
    setTrack(null);

    queueRef.current = [];
    queueIndexRef.current = -1;
    setQueueState([]);
    setQueueIndex(-1);

    setMiniPlayerVisible(false);
  }, [stop]);

  const hideMiniPlayer = useCallback(() => setMiniPlayerVisible(false), []);
  const showMiniPlayer = useCallback(() => setMiniPlayerVisible(true), []);

  useEffect(() => {
    const currentTrack = trackRef.current;
    if (!currentTrack) return;
    if (!isLoaded) return;

    const now = Date.now();
    if (now - lastPersistRef.current <= 1500) return;

    lastPersistRef.current = now;

    saveContinue({
      track: currentTrack,
      positionMs,
      savedAt: now,
    }).catch(() => {});
  }, [positionMs, isLoaded]);

  useEffect(() => {
    if (!status?.isLoaded) return;
    if (!status?.didJustFinish) return;

    const currentTrack = trackRef.current;
    if (!currentTrack) return;

    if (lastFinishTrackIdRef.current === currentTrack.id) return;
    lastFinishTrackIdRef.current = currentTrack.id;

    const list = queueRef.current;
    const idx = queueIndexRef.current;

    if (list.length && idx >= 0 && idx < list.length - 1) {
      next().catch(() => {});
    } else {
      player.seekTo(0).catch(() => {});
      player.pause();
    }
  }, [status?.didJustFinish, status?.isLoaded, next, player]);

  // cleanup
  useEffect(() => {
    return () => {
      unload();
    };
  }, [unload]);

  const value = useMemo<PlayerContextValue>(
    () => ({
      track,
      isPlaying,
      positionMs,
      durationMs,
      isBuffering,
      queue,
      queueIndex,
      isMiniPlayerVisible,

      playTrack,
      togglePlayPause,
      seekTo,
      stop,
      closePlayer,
      next,
      prev,
      setQueue,

      hideMiniPlayer,
      showMiniPlayer,
    }),
    [
      track,
      isPlaying,
      positionMs,
      durationMs,
      isBuffering,
      queue,
      queueIndex,
      isMiniPlayerVisible,
      playTrack,
      togglePlayPause,
      seekTo,
      stop,
      closePlayer,
      next,
      prev,
      setQueue,
      hideMiniPlayer,
      showMiniPlayer,
    ]
  );

  return (
    <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx)
    throw new Error("usePlayer deve ser usado dentro de PlayerProvider");
  return ctx;
}
