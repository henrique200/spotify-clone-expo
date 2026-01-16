import { Pressable, Text } from "react-native";
import { Heart } from "lucide-react-native";
import { Track } from "@/types/track";
import { useLiked } from "@/liked/LikedContext";

type Props = {
  track: Track;
  variant?: "square" | "circle";
  iconStyle?: "text" | "icon";
  className?: string;
  pressedOpacity?: number;
  iconSize?: number;
  hitSlop?: number;
  stopPropagation?: boolean;
};

export function LikeButton({
  track,
  variant = "square",
  iconStyle = "text",
  className = "",
  pressedOpacity = 0.7,
  iconSize = 26,
  hitSlop,
  stopPropagation = false,
}: Props) {
  const { isLiked, toggleLike } = useLiked();
  const liked = isLiked(track.id);

  const baseClass =
    variant === "circle"
      ? "h-11 w-11 items-center justify-center"
      : "h-10 w-10 items-center justify-center rounded-[12px] border border-[#242424] bg-[#141414]";

  return (
    <Pressable
      onPress={(e) => {
        if (stopPropagation) e.stopPropagation();
        toggleLike(track);
      }}
      hitSlop={hitSlop}
      className={`${baseClass} ${className}`.trim()}
      style={({ pressed }) => (pressed ? { opacity: pressedOpacity } : null)}
    >
      {iconStyle === "icon" ? (
        <Heart
          size={iconSize}
          color={liked ? "#1DB954" : "white"}
          fill={liked ? "#1DB954" : "transparent"}
        />
      ) : (
        <Text
          className={`text-lg font-black ${
            liked ? "text-[#1DB954]" : "text-white"
          }`}
        >
          {liked ? "♥" : "♡"}
        </Text>
      )}
    </Pressable>
  );
}
