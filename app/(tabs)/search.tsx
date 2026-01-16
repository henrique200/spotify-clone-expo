import { useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Keyboard,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { useLocalSearchParams } from "expo-router";

import { searchTracks } from "@/services/itunes";
import { Track } from "@/types/track";
import { TrackRow } from "@/components/TrackRow";
import { usePlayer } from "@/player/PlayerContext";
import { useRecentSearches } from "@/recent/RecentSearchesContext";
import { TopResultCard } from "@/components/TopResultCard";
import { SpotifyHeader } from "@/components/ui/SpotifyHeader";
import { Camera, Search as SearchIcon } from "lucide-react-native";

export default function Search() {
  const params = useLocalSearchParams<{ q?: string }>();

  const { playTrack, track: current } = usePlayer();
  const {
    items: recent,
    add: addRecent,
    remove: removeRecent,
    clear: clearRecent,
  } = useRecentSearches();

  const [term, setTerm] = useState("Daft Punk");
  const [query, setQuery] = useState("Daft Punk");

  const [loading, setLoading] = useState(false);
  const [tracks, setTracks] = useState<Track[]>([]);
  const [error, setError] = useState<string | null>(null);

  const inputRef = useRef<TextInput>(null);

  const canSearch = useMemo(() => query.trim().length >= 2, [query]);
  const topResult = tracks[0] ?? null;
  const songs = topResult ? tracks.slice(0) : tracks;

  async function runSearch(nextQuery: string) {
    const q = nextQuery.trim();
    if (q.length < 2) {
      setTracks([]);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const results = await searchTracks(q, 25);
      setTracks(results);

      if (results.length) addRecent(q);
    } catch {
      setError("Não foi possível buscar agora.");
    } finally {
      setLoading(false);
    }
  }

  const onSubmit = async () => {
    Keyboard.dismiss();
    const q = term.trim();
    setQuery(q);
    await runSearch(q);
  };

  useEffect(() => {
    const initial = (params.q ?? query).toString();
    setTerm(initial);
    setQuery(initial);
    runSearch(initial);
  }, []);

  const RecentHeader = () => {
    if (!recent.length) return null;

    return (
      <View className="px-4 pb-2">
        <View className="mt-2 flex-row items-center justify-between">
          <Text className="text-[14px] font-extrabold text-white">
            Recentes
          </Text>

          <Pressable
            onPress={clearRecent}
            className="h-8 items-center justify-center rounded-full bg-[#1a1a1a] px-4"
            style={({ pressed }) => (pressed ? { opacity: 0.8 } : null)}
          >
            <Text className="text-xs font-black text-white">Limpar</Text>
          </Pressable>
        </View>

        <View className="mt-3 flex-row flex-wrap gap-2.5">
          {recent.slice(0, 10).map((r) => (
            <View key={r.term} className="flex-row items-center">
              <Pressable
                onPress={async () => {
                  setTerm(r.term);
                  setQuery(r.term);
                  inputRef.current?.blur();
                  await runSearch(r.term);
                }}
                className="h-9 max-w-[240px] items-center justify-center rounded-full bg-[#242424] px-4"
                style={({ pressed }) => (pressed ? { opacity: 0.8 } : null)}
              >
                <Text
                  className="text-xs font-black text-white"
                  numberOfLines={1}
                >
                  {r.term}
                </Text>
              </Pressable>

              <Pressable
                onPress={() => removeRecent(r.term)}
                className="ml-2 h-9 w-9 items-center justify-center rounded-full bg-[#141414]"
                style={({ pressed }) => (pressed ? { opacity: 0.75 } : null)}
              >
                <Text className="text-base font-black text-[#aaa]">✕</Text>
              </Pressable>
            </View>
          ))}
        </View>
      </View>
    );
  };

  const ListHeader = () => (
    <View>
      <RecentHeader />

      {!!topResult && (
        <View className="mt-2 px-4">
          <TopResultCard
            track={topResult}
            onPlay={() => {
              addRecent(query || term);
              playTrack(topResult, tracks);
            }}
          />
        </View>
      )}

      {!!tracks.length && (
        <View className="px-4 pb-1.5 pt-3.5">
          <Text className="text-sm font-black text-white">Músicas</Text>
        </View>
      )}
    </View>
  );

  return (
    <View className="flex-1 bg-black">
      <SpotifyHeader
        title="Buscar"
        avatarLetter="J"
        rightIcons={[
          {
            label: "Camera",
            onPress: () => {},
            icon: <Camera size={22} color="white" strokeWidth={1.8} />,
          },
        ]}
      />

      <View className="mt-3 px-4">
        <View className="flex-row items-center gap-2.5 rounded-xl bg-white px-3">
          <SearchIcon size={20} color="#111" strokeWidth={1.8} />


          <TextInput
            ref={inputRef}
            value={term}
            onChangeText={setTerm}
            placeholder="O que você quer ouvir?"
            placeholderTextColor="#444"
            className="h-12 flex-1 text-[15px] font-extrabold text-[#111]"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
            onSubmitEditing={onSubmit}
          />

          <Pressable
            onPress={onSubmit}
            className="h-10 items-center justify-center rounded-lg bg-[#1DB954] px-3.5"
            style={({ pressed }) => (pressed ? { opacity: 0.85 } : null)}
          >
            <Text className="font-black text-black">Buscar</Text>
          </Pressable>
        </View>
      </View>

      {loading && (
        <View className="py-2.5">
          <ActivityIndicator />
        </View>
      )}

      {error && <Text className="mb-2 px-4 text-[#ff6b6b]">{error}</Text>}

      <FlatList
        data={songs}
        keyExtractor={(x) => x.id}
        contentContainerStyle={{ paddingBottom: 110 }}
        ListHeaderComponent={<ListHeader />}
        renderItem={({ item }) => (
          <View className={current?.id === item.id ? "bg-[#101010]" : ""}>
            <TrackRow
              track={item}
              onPress={() => {
                addRecent(query || term);
                playTrack(item, tracks);
              }}
            />
          </View>
        )}
        ListEmptyComponent={
          !loading ? (
            <Text className="px-4 pt-3.5 text-[#888]">
              {canSearch
                ? "Sem resultados. Tente outro termo."
                : "Digite pelo menos 2 letras e pesquise."}
            </Text>
          ) : null
        }
      />
    </View>
  );
}
