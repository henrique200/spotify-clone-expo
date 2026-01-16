import { Pressable, Text } from "react-native";

type Variant = "primary" | "secondary";

type Props = {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  disabled?: boolean;
  className?: string;
};

const variantClass: Record<Variant, string> = {
  primary: "bg-[#1DB954]",
  secondary: "bg-[#1a1a1a]",
};

const textClass: Record<Variant, string> = {
  primary: "text-black font-black",
  secondary: "text-white font-extrabold",
};

export function SpotifyPillButton({
  label,
  onPress,
  variant = "secondary",
  disabled = false,
  className = "",
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className={`h-10 items-center justify-center rounded-full ${variantClass[variant]} ${className}`.trim()}
      style={({ pressed }) => [
        disabled ? { opacity: 0.35 } : null,
        pressed && !disabled ? { opacity: 0.85 } : null,
      ]}
    >
      <Text className={textClass[variant]}>{label}</Text>
    </Pressable>
  );
}
