import { Text } from "react-native";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

export function SectionTitle({ children, className = "" }: Props) {
  return (
    <Text className={`px-4 text-[28px] font-black text-white ${className}`.trim()}>
      {children}
    </Text>
  );
}
