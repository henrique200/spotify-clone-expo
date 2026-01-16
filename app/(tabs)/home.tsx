import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { useRecentSearches } from "@/recent/RecentSearchesContext";
import { useLiked } from "@/liked/LikedContext";
import { usePlayer } from "@/player/PlayerContext";
import { searchTracks } from "@/services/itunes";
import { Track } from "@/types/track";
import { clearContinue, loadContinue } from "@/storage/continueListening";
import type { ContinueState } from "@/types/continue";
import { useFocusEffect } from "@react-navigation/native";
import { SpotifyHeader } from "@/components/ui/SpotifyHeader";
import { SpotifyChip } from "@/components/ui/SpotifyChip";
import { SpotifyPillButton } from "@/components/ui/SpotifyPillButton";
import { PlaylistHeaderCard } from "@/components/ui/PlaylistHeaderCard";
import { PlayCircleButton } from "@/components/ui/PlayCircleButton";
import { TrackMetaRow } from "@/components/ui/TrackMetaRow";
import { SectionTitle } from "@/components/ui/SectionTitle";

export default function Home() {
  const router = useRouter();
  const { items: recent } = useRecentSearches();
  const { likedList } = useLiked();

  const {
    playTrack,
    seekTo,
    track: currentTrack,
    isMiniPlayerVisible,
    showMiniPlayer,
  } = usePlayer();

  const [chip, setChip] = useState<"Tudo" | "Música" | "Podcasts">(
    "Tudo"
  );

  const [continueState, setContinueState] =
    useState<ContinueState | null>(null);

  const [albumShelf, setAlbumShelf] = useState<Track[]>([]);
  const seededOnceRef = useRef(false);

  const refreshContinue = useCallback(async () => {
    const data = await loadContinue();
    setContinueState(data);
  }, []);

  useEffect(() => {
    refreshContinue().catch(() => {});
  }, [refreshContinue]);

  useFocusEffect(
    useCallback(() => {
      refreshContinue().catch(() => {});
    }, [refreshContinue])
  );

  const onSurpriseMe = async () => {
    const seeds = [
      "Daft Punk",
      "Radiohead",
      "Sia",
      "Imagine Dragons",
      "Post Malone",
      "Linkin Park",
    ];
    const pick = seeds[Math.floor(Math.random() * seeds.length)];

    const results: Track[] = await searchTracks(pick, 25);
    if (results.length) {
      await playTrack(results[0], results);
    } else {
      router.push(`/(tabs)/search?q=${encodeURIComponent(pick)}`);
    }
  };

  const onPressLikedSongs = () => router.push("/(tabs)/library");

  const onPlayLiked = async () => {
    if (!likedList.length) return;
    await playTrack(likedList[0], likedList);
  };

  const onContinue = async () => {
    if (!continueState?.track) return;

    showMiniPlayer();

    if (currentTrack?.id === continueState.track.id) {
      await seekTo(continueState.positionMs);
      return;
    }

    await playTrack(continueState.track);

    setTimeout(() => {
      seekTo(continueState.positionMs).catch(() => {});
    }, 160);
  };

  const onRemoveContinue = async () => {
    await clearContinue();
    setContinueState(null);
  };

  useEffect(() => {
    if (seededOnceRef.current) return;

    const seedTerms = recent.length
      ? recent.slice(0, 3).map((r) => r.term)
      : ["Grupo Menos É Mais", "Racionais", "Daft Punk"];

    seededOnceRef.current = true;

    (async () => {
      try {
        const resultsArrays = await Promise.all(
          seedTerms.map((t) => searchTracks(t, 8))
        );

        const flat = resultsArrays.flat().filter((t) => !!t.artworkUrl);

        const seen = new Set<string>();
        const unique: Track[] = [];
        for (const t of flat) {
          if (seen.has(t.id)) continue;
          seen.add(t.id);
          unique.push(t);
          if (unique.length >= 12) break;
        }

        setAlbumShelf(unique);
      } catch {
        setAlbumShelf([]);
      }
    })();
  }, [recent]);

  const likedCovers = useMemo(
    () => likedList.slice(0, 6).map((t) => t.artworkUrl),
    [likedList]
  );

  return (
    <ScrollView
      className="flex-1 bg-black"
      contentContainerStyle={{ paddingBottom: 120 }}
    >
      <SpotifyHeader title="Home" avatarLetter="J" />

      <View className="mt-3 flex-row gap-2 px-4">
        <SpotifyChip
          label="Tudo"
          active={chip === "Tudo"}
          onPress={() => setChip("Tudo")}
        />
        <SpotifyChip
          label="Música"
          active={chip === "Música"}
          onPress={() => setChip("Música")}
        />
        <SpotifyChip
          label="Podcasts"
          active={chip === "Podcasts"}
          onPress={() => setChip("Podcasts")}
        />
      </View>

      <View className="mt-4 flex-row gap-2.5 px-4">
        <SpotifyPillButton
          label="Buscar"
          onPress={() => router.push("/(tabs)/search")}
          className="flex-1"
        />
        <SpotifyPillButton
          label="Surprise me"
          onPress={onSurpriseMe}
          variant="primary"
          className="flex-1"
        />
      </View>

      {currentTrack && !isMiniPlayerVisible && (
        <View className="mt-3 px-4">
          <SpotifyPillButton label="Show player" onPress={showMiniPlayer} />
        </View>
      )}

      {continueState?.track && (
        <View className="mt-6">
          <SectionTitle>Não sai do seu fone</SectionTitle>

          <View className="mt-3 px-4">
            <Pressable
              onPress={onContinue}
              className="flex-row items-center gap-3 rounded-2xl bg-[#111] p-3"
              style={({ pressed }) => (pressed ? { opacity: 0.92 } : null)}
            >
              <TrackMetaRow
                artworkUrl={continueState.track.artworkUrl}
                title={continueState.track.title}
                subtitle={continueState.track.artist}
                rowClassName="flex-1"
                imageClassName="h-14 w-14 rounded-xl bg-[#222]"
                titleClassName="text-[16px] font-black text-white"
                subtitleClassName="mt-1 text-[13px] text-[#b3b3b3]"
              />

              <View className="flex-row items-center gap-2">
                <PlayCircleButton
                  onPress={() => onContinue().catch(() => {})}
                  size={44}
                  stopPropagation
                />

                <Pressable
                  onPress={(e) => {
                    e.stopPropagation();
                    onRemoveContinue().catch(() => {});
                  }}
                  className="h-11 w-11 items-center justify-center rounded-full bg-[#1a1a1a]"
                  style={({ pressed }) => (pressed ? { opacity: 0.8 } : null)}
                >
                  <Text className="text-white text-[16px]">✕</Text>
                </Pressable>
              </View>
            </Pressable>
          </View>
        </View>
      )}

      <View className="mt-8">
        <SectionTitle>Singles e álbuns que todo mundo gosta</SectionTitle>

        <FlatList
          data={albumShelf}
          keyExtractor={(t) => t.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 16,
            gap: 12,
            paddingTop: 14,
          }}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => playTrack(item, albumShelf)}
              className="w-[160px]"
              style={({ pressed }) => (pressed ? { opacity: 0.9 } : null)}
            >
              <Image
                source={{ uri: item.artworkUrl }}
                className="h-[160px] w-[160px] rounded-2xl bg-[#1a1a1a]"
              />
              <Text
                numberOfLines={2}
                className="mt-2 text-[14px] font-black text-white"
              >
                {item.artist || item.title}
              </Text>
              <Text
                numberOfLines={1}
                className="mt-1 text-[12px] text-[#a7a7a7]"
              >
                Playlist
              </Text>
            </Pressable>
          )}
          ListEmptyComponent={
            <Text className="px-4 pt-4 text-[#888]">Carregando sugestões…</Text>
          }
        />
      </View>

      <View className="mt-8 px-4">
        <PlaylistHeaderCard
          title="Músicas Curtidas"
          subtitle={
            likedList.length ? `${likedList.length} músicas` : "Sem músicas ainda"
          }
          titleClassName="text-[18px]"
          onPress={onPressLikedSongs}
          actions={
            <PlayCircleButton
              onPress={() => onPlayLiked().catch(() => {})}
              disabled={!likedList.length}
              stopPropagation
              className=""
            />
          }
        >
          {!!likedCovers.length && (
            <View className="mt-3 flex-row flex-wrap gap-2">
              {likedCovers.map((uri, idx) => (
                <Image
                  key={`${uri}-${idx}`}
                  source={{ uri }}
                  className="h-[54px] w-[54px] rounded-xl bg-[#222]"
                />
              ))}
            </View>
          )}
        </PlaylistHeaderCard>
      </View>
    </ScrollView>
  );
}
