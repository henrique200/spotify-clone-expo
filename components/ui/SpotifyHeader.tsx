import { Pressable, Text, View } from "react-native";
import type { ReactNode } from "react";

type HeaderIcon = {
  label: string;
  onPress?: () => void;
  icon?: ReactNode;
};

export function SpotifyHeader({
  title,
  avatarLetter,
  rightIcons = [],
}: {
  title: string;
  avatarLetter: string;
  rightIcons?: HeaderIcon[];
}) {
  return (
    <View className="px-4 pt-14">
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-3">
          <View className="h-10 w-10 items-center justify-center rounded-full bg-[#ff4fa8]">
            <Text className="text-base font-black text-black">
              {avatarLetter}
            </Text>
          </View>

          <Text className="text-[34px] font-black text-white">{title}</Text>
        </View>

        <View className="flex-row items-center gap-3">
          {rightIcons.map((it, idx) => (
            <Pressable
              key={`${it.label}-${idx}`}
              onPress={it.onPress}
              hitSlop={10}
              style={({ pressed }) => (pressed ? { opacity: 0.7 } : null)}
              className="h-10 w-10 items-center justify-center"
            >
              {it.icon ? (
                it.icon
              ) : (
                <Text className="text-[18px] text-white">{it.label}</Text>
              )}
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}
