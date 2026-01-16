import { View } from "react-native";

type Props = {
  progress: number;
  containerClassName?: string;
  barClassName?: string;
};

export function TrackProgressBar({
  progress,
  containerClassName = "h-[3px] bg-[#2a2a2a]",
  barClassName = "h-full bg-[#1DB954]",
}: Props) {
  const clamped = Math.max(0, Math.min(1, progress));

  return (
    <View className={containerClassName}>
      <View style={{ width: `${clamped * 100}%` }} className={barClassName} />
    </View>
  );
}
