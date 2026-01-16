import { Image, Pressable, Text, View } from "react-native";
import Slider from "@react-native-community/slider";
import { useRouter } from "expo-router";
import { usePlayer } from "@/player/PlayerContext";
import { ChevronDown, MoreVertical, X } from "lucide-react-native";
import { SpotifyControls } from "@/components/player/SpotifyControls";
import { LikeButton } from "@/components/ui/LikeButton";

function fmt(ms: number) {
  const total = Math.floor(ms / 1000);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export default function NowPlaying() {
  const router = useRouter();

  const {
    track,
    isPlaying,
    positionMs,
    durationMs,
    isBuffering,
    togglePlayPause,
    seekTo,
    next,
    prev,
    queue,
    queueIndex,
    stop,
  } = usePlayer();

  if (!track) {
    return (
      <View className="flex-1 bg-black px-5 pt-14">
        <View className="mb-6 flex-row items-center justify-between">
          <Pressable
            onPress={() => router.back()}
            className="h-10 w-10 items-center justify-center"
            style={({ pressed }) => (pressed ? { opacity: 0.7 } : null)}
          >
            <ChevronDown size={26} color="white" />
          </Pressable>

          <Text className="text-[12px] font-bold text-[#b3b3b3]">
            Now Playing
          </Text>

          <View className="h-10 w-10" />
        </View>

        <Text className="text-[22px] font-black text-white">Nada tocando</Text>
        <Text className="mt-1.5 text-sm text-[#b3b3b3]">
          Volte no Search e toque um preview.
        </Text>
      </View>
    );
  }

  const hasPrev = queueIndex > 0;
  const hasNext = queueIndex >= 0 && queueIndex < queue.length - 1;
  const canPrev = hasPrev || positionMs > 2500;

  return (
    <View className="flex-1 bg-black px-5 pt-14">
      <View className="mb-6 flex-row items-center justify-between">
        <Pressable
          onPress={() => router.back()}
          className="h-10 w-10 items-center justify-center"
          style={({ pressed }) => (pressed ? { opacity: 0.7 } : null)}
        >
          <ChevronDown size={26} color="white" />
        </Pressable>

        <View className="items-center">
          <Text className="text-[11px] font-black tracking-widest text-[#b3b3b3]">
            TOCANDO AGORA
          </Text>
          <Text
            numberOfLines={1}
            className="mt-1 max-w-[240px] text-[12px] font-bold text-white"
          >
            {track.title}
          </Text>
        </View>

        <Pressable
          onPress={() => {}}
          className="h-10 w-10 items-center justify-center"
          style={({ pressed }) => (pressed ? { opacity: 0.7 } : null)}
        >
          <MoreVertical size={22} color="white" />
        </Pressable>
      </View>

      <Image
        source={{ uri: track.artworkUrl }}
        className="aspect-square w-full rounded-[18px] bg-[#222]"
      />

      <View className="mt-5 flex-row items-center justify-between">
        <View className="flex-1 pr-3">
          <Text numberOfLines={1} className="text-[22px] font-black text-white">
            {track.title}
          </Text>
          <Text numberOfLines={1} className="mt-1.5 text-sm text-[#b3b3b3]">
            {track.artist}
          </Text>
        </View>

        <LikeButton
          track={track}
          iconStyle="icon"
          variant="circle"
          hitSlop={10}
          className="h-11 w-11"
        />
      </View>

      <View className="mt-6">
        <Slider
          minimumValue={0}
          maximumValue={Math.max(1, durationMs)}
          value={Math.min(positionMs, durationMs || 0)}
          onSlidingComplete={(v) => seekTo(Math.floor(v))}
          minimumTrackTintColor="#1DB954"
          maximumTrackTintColor="#333"
          thumbTintColor="#1DB954"
        />
        <View className="mt-1.5 flex-row justify-between">
          <Text className="text-xs text-[#888]">{fmt(positionMs)}</Text>
          <Text className="text-xs text-[#888]">{fmt(durationMs)}</Text>
        </View>
      </View>

      <View className="mt-7">
        <SpotifyControls
          size="large"
          isPlaying={isBuffering ? false : isPlaying}
          onToggle={togglePlayPause}
          onPrev={canPrev ? () => prev() : undefined}
          onNext={hasNext ? () => next() : undefined}
        />
      </View>

      <View className="mt-5 items-center">
        <Text className="text-center text-xs text-[#666]">
          Preview de ~30s • {queueIndex + 1}/{Math.max(1, queue.length)}
        </Text>

        <Pressable
          onPress={() => stop()}
          className="mt-4 h-10 w-10 items-center justify-center rounded-full bg-[#111]"
          style={({ pressed }) => (pressed ? { opacity: 0.8 } : null)}
        >
          <X size={20} color="white" />
        </Pressable>
      </View>
    </View>
  );
}
