import { Text, View } from "react-native";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import type { ReactNode } from "react";

type Props = {
  title: string;
  subtitle?: string;
  onPress?: () => void;
  actions?: ReactNode;
  children?: ReactNode;
  titleClassName?: string;
  subtitleClassName?: string;
};

export function PlaylistHeaderCard({
  title,
  subtitle,
  onPress,
  actions,
  children,
  titleClassName = "",
  subtitleClassName = "",
}: Props) {
  return (
    <SurfaceCard onPress={onPress}>
      <View className="flex-row items-center justify-between">
        <View className="flex-1 pr-3">
          <Text
            className={`text-[16px] font-black text-white ${titleClassName}`.trim()}
          >
            {title}
          </Text>
          {!!subtitle && (
            <Text
              className={`mt-1 text-[13px] text-[#a7a7a7] ${subtitleClassName}`.trim()}
            >
              {subtitle}
            </Text>
          )}
        </View>

        {actions}
      </View>

      {children}
    </SurfaceCard>
  );
}
