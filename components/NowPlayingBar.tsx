import { useMemo, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Image,
  PanResponder,
  Pressable,
  Text,
  View,
} from "react-native";
import { useRouter, usePathname } from "expo-router";
import { usePlayer } from "@/player/PlayerContext";
import {
  ChevronDown,
  MoreVertical,
  PlusCircle,
  Play,
  Pause,
  X,
} from "lucide-react-native";
import { SpotifyControls } from "@/components/player/SpotifyControls";
import { TrackMetaRow } from "@/components/ui/TrackMetaRow";
import { TrackProgressBar } from "@/components/ui/TrackProgressBar";

const { height: SCREEN_H } = Dimensions.get("window");

export function NowPlayingBar() {
  const router = useRouter();
  const pathname = usePathname();
  const isNowPlayingScreen = pathname === "/now-playing";

  const {
    track,
    isPlaying,
    togglePlayPause,
    positionMs,
    durationMs,
    isMiniPlayerVisible,
    hideMiniPlayer,
    showMiniPlayer,
    closePlayer,
    next,
    prev,
  } = usePlayer();

  const translateY = useRef(new Animated.Value(0)).current;
  const isClosingRef = useRef(false);

  const expand = useRef(new Animated.Value(0)).current;
  const [isExpanding, setIsExpanding] = useState(false);

  const progress = durationMs > 0 ? Math.min(1, positionMs / durationMs) : 0;

  const resetMiniPosition = () => {
    Animated.spring(translateY, {
      toValue: 0,
      useNativeDriver: true,
      bounciness: 0,
      speed: 18,
    }).start();
  };

  const closeMiniWithAnimation = () => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;

    Animated.timing(translateY, {
      toValue: 140,
      duration: 160,
      useNativeDriver: true,
    }).start(() => {
      hideMiniPlayer();
      translateY.setValue(0);
      isClosingRef.current = false;
    });
  };

  const openNowPlayingWithAnimation = () => {
    if (isExpanding) return;
    setIsExpanding(true);

    showMiniPlayer();

    Animated.timing(expand, {
      toValue: 1,
      duration: 220,
      useNativeDriver: true,
    }).start(() => {
      router.push("/now-playing");
      expand.setValue(0);
      setIsExpanding(false);
    });
  };

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_evt, gesture) =>
          Math.abs(gesture.dy) > 6 &&
          Math.abs(gesture.dy) > Math.abs(gesture.dx),
        onPanResponderMove: (_evt, gesture) => {
          if (gesture.dy < 0) {
            translateY.setValue(0);
            return;
          }
          translateY.setValue(Math.min(gesture.dy, 160));
        },
        onPanResponderRelease: (_evt, gesture) => {
          const shouldClose = gesture.dy > 60 || gesture.vy > 1.2;
          if (shouldClose) closeMiniWithAnimation();
          else resetMiniPosition();
        },
        onPanResponderTerminate: () => resetMiniPosition(),
      }),
    [translateY]
  );

  if (!track) return null;
  if (!isMiniPlayerVisible) return null;
  if (isNowPlayingScreen) return null;

  const overlayOpacity = expand.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  const overlayTranslateY = expand.interpolate({
    inputRange: [0, 1],
    outputRange: [SCREEN_H * 0.12, 0],
  });

  const overlayScale = expand.interpolate({
    inputRange: [0, 1],
    outputRange: [0.98, 1],
  });

  const miniOpacity = expand.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0],
  });

  return (
    <>
      <Animated.View
        pointerEvents="box-none"
        style={[
          { position: "absolute", left: 10, right: 10, bottom: 86, zIndex: 50 },
          { transform: [{ translateY }], opacity: miniOpacity },
        ]}
        {...panResponder.panHandlers}
      >
        <View className="overflow-hidden rounded-2xl">
          <Pressable
            className="h-16 flex-row items-center gap-2.5 rounded-t-2xl border border-[#2a2a2a] bg-[#1b1b1b] px-2.5"
            onPress={openNowPlayingWithAnimation}
            style={({ pressed }) => (pressed ? { opacity: 0.95 } : null)}
          >
            <TrackMetaRow
              artworkUrl={track.artworkUrl}
              title={track.title}
              subtitle={track.artist}
              rowClassName="flex-1 gap-2.5"
              imageClassName="h-11 w-11 rounded-xl bg-[#222]"
              titleClassName="text-[14px] font-bold text-white"
              subtitleClassName="mt-0.5 text-[12px] text-[#b3b3b3]"
            />

            <Pressable
              onPress={(e) => {
                e.stopPropagation();
                togglePlayPause();
              }}
              className="h-11 w-11 items-center justify-center rounded-xl bg-[#2a2a2a]"
              style={({ pressed }) => (pressed ? { opacity: 0.85 } : null)}
            >
              {isPlaying ? (
                <Pause size={18} color="white" fill="white" />
              ) : (
                <Play size={18} color="white" fill="white" />
              )}
            </Pressable>

            <Pressable
              onPress={(e) => {
                e.stopPropagation();
                closeMiniWithAnimation();
              }}
              className="h-11 w-11 items-center justify-center rounded-xl bg-[#141414]"
              style={({ pressed }) => (pressed ? { opacity: 0.85 } : null)}
            >
              <X size={18} color="#cfcfcf" />
            </Pressable>
          </Pressable>

          <TrackProgressBar
            progress={progress}
            containerClassName="h-[3px] overflow-hidden rounded-b-2xl border border-t-0 border-[#2a2a2a] bg-[#2a2a2a]"
          />
        </View>
      </Animated.View>

      {isExpanding && (
        <Animated.View
          pointerEvents="auto"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 999,
            opacity: overlayOpacity,
            transform: [
              { translateY: overlayTranslateY },
              { scale: overlayScale },
            ],
          }}
        >
          <View className="flex-1 bg-black px-5 pt-14">
            <View className="mb-6 flex-row items-center justify-between">
              <Pressable
                onPress={() => router.push("/now-playing")}
                className="h-10 w-10 items-center justify-center"
                style={({ pressed }) => (pressed ? { opacity: 0.7 } : null)}
              >
                <ChevronDown size={26} color="white" />
              </Pressable>

              <View className="items-center">
                <Text className="text-[11px] font-black tracking-widest text-[#b3b3b3]">
                  TOCANDO AGORA
                </Text>
                <Text
                  numberOfLines={1}
                  className="mt-1 max-w-[240px] text-[12px] font-bold text-white"
                >
                  {track.title}
                </Text>
              </View>

              <Pressable
                onPress={() => {}}
                className="h-10 w-10 items-center justify-center"
                style={({ pressed }) => (pressed ? { opacity: 0.7 } : null)}
              >
                <MoreVertical size={22} color="white" />
              </Pressable>
            </View>

            <View className="items-center">
              <Image
                source={{ uri: track.artworkUrl }}
                className="h-80 w-80 rounded-3xl bg-[#222]"
              />
            </View>

            <View className="mt-6 flex-row items-center justify-between">
              <View className="flex-1 pr-3">
                <Text
                  numberOfLines={1}
                  className="text-[22px] font-black text-white"
                >
                  {track.title}
                </Text>
                <Text
                  numberOfLines={1}
                  className="mt-1 text-[14px] text-[#b3b3b3]"
                >
                  {track.artist}
                </Text>
              </View>

              <Pressable
                onPress={() => {}}
                className="h-11 w-11 items-center justify-center"
                style={({ pressed }) => (pressed ? { opacity: 0.75 } : null)}
              >
                <PlusCircle size={28} color="white" />
              </Pressable>
            </View>

            <View className="mt-6">
              <TrackProgressBar
                progress={progress}
                containerClassName="h-1 overflow-hidden rounded-full bg-[#2a2a2a]"
              />

              <View className="mt-2 flex-row justify-between">
                <Text className="text-[11px] text-[#777]">
                  {Math.floor(positionMs / 1000)}s
                </Text>
                <Text className="text-[11px] text-[#777]">
                  {Math.floor(durationMs / 1000)}s
                </Text>
              </View>
            </View>

            <View className="mt-6">
              <SpotifyControls
                size="large"
                isPlaying={isPlaying}
                onToggle={togglePlayPause}
                onPrev={() => prev()}
                onNext={() => next()}
              />
            </View>

            <View className="mt-5 items-center">
              <Pressable
                onPress={() => closePlayer()}
                className="h-10 w-10 items-center justify-center rounded-full bg-[#111]"
                style={({ pressed }) => (pressed ? { opacity: 0.8 } : null)}
              >
                <X size={20} color="white" />
              </Pressable>
            </View>
          </View>
        </Animated.View>
      )}
    </>
  );
}
