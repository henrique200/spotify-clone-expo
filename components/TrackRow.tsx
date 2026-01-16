import { Pressable } from "react-native";
import { Track } from "@/types/track";
import { LikeButton } from "@/components/ui/LikeButton";
import { TrackMetaRow } from "@/components/ui/TrackMetaRow";

export function TrackRow({
  track,
  onPress,
}: {
  track: Track;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center gap-3 px-3.5 py-2.5"
      style={({ pressed }) => (pressed ? { opacity: 0.7 } : null)}
    >
      <TrackMetaRow
        artworkUrl={track.artworkUrl}
        title={track.title}
        subtitle={track.artist}
        rowClassName="flex-1"
        imageClassName="h-14 w-14 rounded-lg bg-[#222]"
        titleClassName="text-[15px] font-semibold text-white"
        subtitleClassName="mt-0.5 text-[13px] text-[#a9a9a9]"
      />

      <LikeButton track={track} stopPropagation />
    </Pressable>
  );
}
