import { FlatList, Text, View } from "react-native";
import { useLiked } from "@/liked/LikedContext";
import { usePlayer } from "@/player/PlayerContext";
import { TrackRow } from "@/components/TrackRow";
import { SpotifyHeader } from "@/components/ui/SpotifyHeader";
import { SpotifyPillButton } from "@/components/ui/SpotifyPillButton";
import { PlaylistHeaderCard } from "@/components/ui/PlaylistHeaderCard";

export default function Library() {
  const { likedList, clearAll } = useLiked();
  const { playTrack } = usePlayer();

  return (
    <View className="flex-1 bg-black">
      <SpotifyHeader title="Músicas Curtidas" avatarLetter="J" />

      <View className="mt-3 px-4">
        <PlaylistHeaderCard
          title={
            likedList.length ? `${likedList.length} músicas` : "Sem músicas ainda"
          }
        >
          <View className="mt-3 flex-row gap-2">
            <SpotifyPillButton
              label="Tocar"
              variant="primary"
              className="flex-1"
              disabled={!likedList.length}
              onPress={() => {
                if (!likedList.length) return;
                playTrack(likedList[0], likedList);
              }}
            />

            <SpotifyPillButton
              label="Limpar"
              className="flex-1"
              disabled={!likedList.length}
              onPress={clearAll}
            />
          </View>
        </PlaylistHeaderCard>
      </View>

      <FlatList
        data={likedList}
        keyExtractor={(x) => x.id}
        contentContainerStyle={{ paddingBottom: 110, paddingTop: 10 }}
        renderItem={({ item }) => (
          <TrackRow track={item} onPress={() => playTrack(item, likedList)} />
        )}
        ListEmptyComponent={
          <Text className="px-4 pt-4 leading-[18px] text-[#888]">
            Você ainda não curtiu nenhuma música. Vai no Buscar e mete um ♥.
          </Text>
        }
      />
    </View>
  );
}
