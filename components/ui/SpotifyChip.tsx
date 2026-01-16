import { Pressable, Text } from "react-native";

export function SpotifyChip({
  label,
  active,
  onPress,
}: {
  label: string;
  active?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className={`h-9 items-center justify-center rounded-full px-4 ${
        active ? "bg-[#1DB954]" : "bg-[#242424]"
      }`}
      style={({ pressed }) => (pressed ? { opacity: 0.85 } : null)}
    >
      <Text
        className={`font-extrabold ${active ? "text-black" : "text-white"}`}
      >
        {label}
      </Text>
    </Pressable>
  );
}
