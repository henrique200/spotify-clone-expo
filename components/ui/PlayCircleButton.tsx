import { Pressable, Text } from "react-native";

type Props = {
  onPress: () => void;
  mode?: "play" | "toggle";
  isPlaying?: boolean;
  size?: number;
  className?: string;
  pressedOpacity?: number;
  stopPropagation?: boolean;
  labelClassName?: string;
  disabled?: boolean;
};

export function PlayCircleButton({
  onPress,
  mode = "play",
  isPlaying = false,
  size = 44,
  className = "",
  pressedOpacity = 0.85,
  stopPropagation = false,
  labelClassName = "text-[18px] font-black text-black",
  disabled = false,
}: Props) {
  const label = mode === "toggle" ? (isPlaying ? "⏸" : "▶︎") : "▶︎";

  return (
    <Pressable
      onPress={(e) => {
        if (stopPropagation) e.stopPropagation();
        if (!disabled) onPress();
      }}
      disabled={disabled}
      className={`items-center justify-center rounded-full bg-[#1DB954] shrink-0 h-[30px] w-[30px] ${className}`}
      style={({ pressed }) => [
        { width: size, height: size },
        disabled ? { opacity: 0.35 } : null,
        pressed && !disabled ? { opacity: pressedOpacity } : null,
      ]}
    >
      <Text className={labelClassName}>{label}</Text>
    </Pressable>
  );
}
