import { Pressable, View } from "react-native";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  onPress?: () => void;
  className?: string;
  pressedOpacity?: number;
};

export function SurfaceCard({
  children,
  onPress,
  className = "",
  pressedOpacity = 0.9,
}: Props) {
  const baseClass = `rounded-2xl bg-[#111] p-4 ${className}`.trim();

  if (!onPress) {
    return <View className={baseClass}>{children}</View>;
  }

  return (
    <Pressable
      onPress={onPress}
      className={baseClass}
      style={({ pressed }) => (pressed ? { opacity: pressedOpacity } : null)}
    >
      {children}
    </Pressable>
  );
}
