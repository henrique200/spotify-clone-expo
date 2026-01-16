import "../global.css";
import { Stack } from "expo-router";
import { StatusBar, View } from "react-native";
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import { PlayerProvider } from "@/player/PlayerContext";
import { NowPlayingBar } from "@/components/NowPlayingBar";
import { LikedProvider } from "@/liked/LikedContext";
import { RecentSearchesProvider } from "@/recent/RecentSearchesContext";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <RootLayoutContent />
    </SafeAreaProvider>
  );
}

function RootLayoutContent() {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#0b0b0b",
        paddingTop: insets.top,
        paddingLeft: insets.left,
        paddingRight: insets.right,
      }}
    >
      <RecentSearchesProvider>
        <LikedProvider>
          <PlayerProvider>
            <StatusBar barStyle="light-content" />
            <Stack
              screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: "#0b0b0b" },
              }}
            />
            <NowPlayingBar />
          </PlayerProvider>
        </LikedProvider>
      </RecentSearchesProvider>
    </View>
  );
}
