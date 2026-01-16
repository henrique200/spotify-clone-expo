import { Pressable, View } from "react-native";
import { Play, Pause, SkipBack, SkipForward } from "lucide-react-native";
import type { ReactNode } from "react";

type Props = {
  isPlaying: boolean;
  onToggle: () => void;

  onNext?: () => void;
  onPrev?: () => void;

  size?: "normal" | "large";
};

export function SpotifyControls({
  isPlaying,
  onToggle,
  onNext,
  onPrev,
  size = "large",
}: Props) {
  const playBtn = size === "large" ? 72 : 64;
  const playIcon = size === "large" ? 34 : 30;
  const navIcon = size === "large" ? 32 : 30;

  return (
    <View className="flex-row items-center justify-between px-6">
      <IconButton onPress={onPrev} disabled={!onPrev}>
        <SkipBack size={navIcon} color="white" />
      </IconButton>

      <Pressable
        onPress={onToggle}
        className="items-center justify-center rounded-full bg-white p-2"
        style={({ pressed }) => [
          { width: playBtn, height: playBtn },
          pressed ? { opacity: 0.85 } : null,
        ]}
      >
        {isPlaying ? (
          <Pause size={playIcon} color="black" fill="black" />
        ) : (
          <Play size={playIcon} color="black" fill="black" />
        )}
      </Pressable>

      <IconButton onPress={onNext} disabled={!onNext}>
        <SkipForward size={navIcon} color="white" />
      </IconButton>
    </View>
  );
}

function IconButton({
  children,
  onPress,
  disabled,
}: {
  children: ReactNode;
  onPress?: () => void;
  disabled?: boolean;
}) {
  const isDisabled = !onPress || disabled;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      className="h-12 w-12 items-center justify-center"
      hitSlop={10}
      style={({ pressed }) => [
        isDisabled ? { opacity: 0.25 } : null,
        pressed ? { opacity: 0.6 } : null,
      ]}
    >
      {children}
    </Pressable>
  );
}
