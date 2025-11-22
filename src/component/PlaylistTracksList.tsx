import { fontSize } from '../constants/Tokens';
import { trackTitleFilter } from '../helper/Filter';
import { generateTracksListId } from '../helper/miscellaneous';
import { Playlist } from '../helper/types';
import { useNavigationSearch } from '../hooks/useNavigationSearch';
import { defaultStyles } from '../styles/defaultStyles';
import { useMemo } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { QueueControls } from './QueueControls';
import TrackList from './TrackList';

export const PlaylistTracksList = ({ playlist }: { playlist: Playlist }) => {
  const { search } = useNavigationSearch({
    searchBarOptions: {
      hideWhenScrolling: true,
      placeholder: 'Find in playlist',
    },
  });

  const filteredPlaylistTracks = useMemo(() => {
    return playlist.tracks.filter(trackTitleFilter(search));
  }, [playlist.tracks, search]);

  return (
    <TrackList
      id={generateTracksListId(playlist.name, search)}
      scrollEnabled={false}
      hideQueueControls={true}
      ListHeaderComponentStyle={styles.playlistHeaderContainer}
      ListHeaderComponent={
        <View>
          <View style={styles.artworkImageContainer}>
            <Image
              source={{
                uri: playlist.artworkPreview,
              }}
              resizeMode={'contain'}
              style={styles.artworkImage}
            />
          </View>

          <Text numberOfLines={1} style={styles.playlistNameText}>
            {playlist.name}
          </Text>

          {search.length === 0 && (
            <QueueControls
              style={{ paddingTop: 24 }}
              tracks={playlist.tracks}
            />
          )}
        </View>
      }
      tracks={filteredPlaylistTracks}
    />
  );
};

const styles = StyleSheet.create({
  playlistHeaderContainer: {
    flex: 1,
    marginBottom: 32,
  },
  artworkImageContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    height: 300,
  },
  artworkImage: {
    width: '85%',
    height: '100%',
    borderRadius: 12,
  },
  playlistNameText: {
    ...defaultStyles.text,
    marginTop: 22,
    textAlign: 'center',
    fontSize: fontSize.lg,
    fontWeight: '800',
  },
});
