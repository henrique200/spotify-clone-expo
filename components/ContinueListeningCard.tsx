import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { usePlayer } from "@/player/PlayerContext";
import { PlayCircleButton } from "@/components/ui/PlayCircleButton";
import { TrackMetaRow } from "@/components/ui/TrackMetaRow";
import { TrackProgressBar } from "@/components/ui/TrackProgressBar";

export function ContinueListeningCard() {
  const router = useRouter();
  const { track, positionMs, durationMs, isPlaying, togglePlayPause } =
    usePlayer();

  if (!track) return null;

  const progress = durationMs > 0 ? Math.min(1, positionMs / durationMs) : 0;

  return (
    <Pressable
      onPress={() => router.push("/now-playing")}
      className="mt-4 overflow-hidden rounded-2xl border border-[#242424] bg-[#141414]"
      style={({ pressed }) => (pressed ? { opacity: 0.92 } : null)}
    >
      <View className="flex-row items-center gap-3 px-3 py-3">
        <TrackMetaRow
          artworkUrl={track.artworkUrl}
          title={track.title}
          subtitle={track.artist}
          overline="Continue listening"
          rowClassName="flex-1"
          imageClassName="h-14 w-14 rounded-xl bg-[#222]"
          titleClassName="mt-1 text-[16px] font-black text-white"
          subtitleClassName="mt-0.5 text-[12px] text-[#b3b3b3]"
          overlineClassName="text-[12px] font-bold text-[#b3b3b3]"
        />

        <PlayCircleButton
          onPress={togglePlayPause}
          mode="toggle"
          isPlaying={isPlaying}
          size={48}
          stopPropagation
        />
      </View>

      <TrackProgressBar progress={progress} />
    </Pressable>
  );
}
