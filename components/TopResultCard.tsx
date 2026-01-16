import { Pressable, Text, View } from "react-native";
import { Track } from "@/types/track";
import { LikeButton } from "@/components/ui/LikeButton";
import { TrackMetaRow } from "@/components/ui/TrackMetaRow";

export function TopResultCard({
  track,
  onPlay,
  onPress,
}: {
  track: Track;
  onPlay: () => void;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress ?? onPlay}
      className="rounded-[18px] border border-[#242424] bg-[#121212] p-3"
      style={({ pressed }) => (pressed ? { opacity: 0.85 } : null)}
    >
      <TrackMetaRow
        artworkUrl={track.artworkUrl}
        title={track.title}
        subtitle={track.artist}
        overline="Top result"
        rowClassName="items-start"
        imageClassName="h-[82px] w-[82px] rounded-[14px] bg-[#222]"
        titleClassName="text-base font-black text-white"
        subtitleClassName="mt-0.5 text-[13px] text-[#b3b3b3]"
        overlineClassName="mb-1.5 text-xs font-bold text-[#a9a9a9]"
      >
        <View className="mt-2.5 flex-row items-center gap-2.5">
          <Pressable
            onPress={onPlay}
            className="h-[34px] items-center justify-center rounded-full bg-[#1DB954] px-3.5"
            style={({ pressed }) => (pressed ? { opacity: 0.8 } : null)}
          >
            <Text className="font-black text-[#0b0b0b]">▶︎ Play</Text>
          </Pressable>

          <LikeButton
            track={track}
            stopPropagation
            className="h-[34px] w-[34px]"
          />
        </View>
      </TrackMetaRow>
    </Pressable>
  );
}
