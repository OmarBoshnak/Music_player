import { PlaylistTracksList } from '../../component/PlaylistTracksList';
import { PlaylistsList } from '../../component/PlaylistsList';
import { playlistNameFilter } from '../../helper/Filter';
import { Playlist } from '../../helper/types';
import { useNavigationSearch } from '../../hooks/useNavigationSearch';
import { usePlaylists } from '../../redux/selectors/librarySelectors';
import { defaultStyles } from '../../styles/defaultStyles';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useEffect, useMemo } from 'react';
import { ScrollView, View } from 'react-native';

export const PlaylistsListScreen = () => {
  const navigation = useNavigation<any>();

  const { search } = useNavigationSearch({
    searchBarOptions: {
      placeholder: 'Find in playlists',
    },
  });

  const { playlists } = usePlaylists();

  const filteredPlaylists = useMemo(() => {
    return playlists.filter(playlistNameFilter(search));
  }, [playlists, search]);

  const handlePlaylistPress = (playlist: Playlist) => {
    navigation.navigate('PlaylistDetail', { name: playlist.name });
  };

  return (
    <View style={defaultStyles.container}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        style={{
          paddingHorizontal: 10,
        }}
      >
        <PlaylistsList
          scrollEnabled={false}
          playlists={filteredPlaylists}
          onPlaylistPress={handlePlaylistPress}
        />
      </ScrollView>
    </View>
  );
};

export const PlaylistDetailScreen = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { name: playlistName } = route.params || {};

  const { playlists } = usePlaylists();

  const playlist = playlists.find(playlist => playlist.name === playlistName);

  useEffect(() => {
    if (!playlist) {
      console.warn(`Playlist ${playlistName} was not found!`);
      navigation.goBack();
    }
  }, [playlist, playlistName, navigation]);

  if (!playlist) {
    return null;
  }

  return (
    <View style={defaultStyles.container}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        style={{ paddingHorizontal: 10 }}
      >
        <PlaylistTracksList playlist={playlist} />
      </ScrollView>
    </View>
  );
};
