import { PlaylistListItem } from './PlaylistListItem';
import { unknownTrackImageUrl } from '../constants/Images';
import { playlistNameFilter } from '../helper/Filter';
import { Playlist } from '../helper/types';
import { useNavigationSearch } from '../hooks/useNavigationSearch';
import { utilsStyles } from '../styles/defaultStyles';
import { useMemo } from 'react';
import { FlatList, FlatListProps, Image, Text, View } from 'react-native';

type PlaylistsListProps = {
  playlists: Playlist[];
  onPlaylistPress: (playlist: Playlist) => void;
} & Partial<FlatListProps<Playlist>>;

const ItemDivider = () => (
  <View
    style={{ ...utilsStyles.itemSeprator, marginLeft: 80, marginVertical: 12 }}
  />
);

export const PlaylistsList = ({
  playlists,
  onPlaylistPress: handlePlaylistPress,
  ...flatListProps
}: PlaylistsListProps) => {
  const { search } = useNavigationSearch({
    searchBarOptions: {
      placeholder: 'Find in playlist',
    },
  });

  const filteredPlaylist = useMemo(() => {
    return playlists.filter(playlistNameFilter(search));
  }, [playlists, search]);

  return (
    <FlatList
      contentContainerStyle={{ paddingTop: 10, paddingBottom: 128 }}
      ItemSeparatorComponent={ItemDivider}
      ListFooterComponent={ItemDivider}
      ListEmptyComponent={
        <View>
          <Text style={utilsStyles.emptyContentText}>No playlist found</Text>

          <Image
            source={{ uri: unknownTrackImageUrl }}
            style={utilsStyles.emptyContentImage}
          />
        </View>
      }
      data={filteredPlaylist}
      renderItem={({ item: playlist }) => (
        <PlaylistListItem
          playlist={playlist}
          onPress={() => handlePlaylistPress(playlist)}
        />
      )}
      {...flatListProps}
    />
  );
};
