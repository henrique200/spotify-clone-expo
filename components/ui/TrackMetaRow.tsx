import { Image, Text, View } from "react-native";
import type { ReactNode } from "react";

type Props = {
  artworkUrl: string;
  title: string;
  subtitle: string;
  overline?: string;
  children?: ReactNode;
  rowClassName?: string;
  imageClassName?: string;
  textContainerClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  overlineClassName?: string;
  titleLines?: number;
  subtitleLines?: number;
};

export function TrackMetaRow({
  artworkUrl,
  title,
  subtitle,
  overline,
  children,
  rowClassName = "",
  imageClassName = "",
  textContainerClassName = "flex-1",
  titleClassName = "",
  subtitleClassName = "",
  overlineClassName = "",
  titleLines = 1,
  subtitleLines = 1,
}: Props) {
  return (
    <View className={`flex-row items-center gap-3 ${rowClassName}`.trim()}>
      <Image source={{ uri: artworkUrl }} className={imageClassName} />

      <View className={textContainerClassName}>
        {!!overline && (
          <Text className={overlineClassName}>{overline}</Text>
        )}
        <Text numberOfLines={titleLines} className={titleClassName}>
          {title}
        </Text>
        <Text numberOfLines={subtitleLines} className={subtitleClassName}>
          {subtitle}
        </Text>
        {children}
      </View>
    </View>
  );
}
