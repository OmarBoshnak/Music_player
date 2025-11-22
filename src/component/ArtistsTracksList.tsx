import { Artist } from '../helper/types.ts';
import { useNavigationSearch } from '../hooks/useNavigationSearch.tsx';
import { useMemo } from 'react';
import { trackTitleFilter } from '../helper/Filter.ts';
import TrackList from './TrackList.tsx';
import { generateTracksListId } from '../helper/miscellaneous.ts';
import { Image, StyleSheet, Text, View } from 'react-native';
import { unknownArtistImageUrl } from '../constants/Images.ts';
import { defaultStyles } from '../styles/defaultStyles.tsx';
import { fontSize } from '../constants/Tokens.ts';
import { QueueControls } from './QueueControls.tsx';

export const ArtistsTracksList = ({ artist }: { artist: Artist }) => {
  const { search } = useNavigationSearch({
    searchBarOptions: {
      hideWhenScrolling: true,
      placeholder: 'Find in Songs...',
    },
  });

  const filteredArtistTracks = useMemo(() => {
    return artist.tracks.filter(trackTitleFilter(search));
  }, [artist.tracks, search]);

  return (
    <TrackList
      id={generateTracksListId(artist.name, search)}
      tracks={artist.tracks}
      scrollEnabled={false}
      hideQueueControls={true}
      ListHeaderComponentStyle={styles.artistHeaderContainer}
      ListHeaderComponent={
        <View>
          <View style={styles.artworkImageContainer}>
            <Image
              source={{ uri: unknownArtistImageUrl }}
              style={styles.artistImage}
            />
          </View>
          <Text numberOfLines={1} style={styles.artistNameText}>
            {artist.name}
          </Text>

          {search.length === 0 && (
            <QueueControls
              tracks={filteredArtistTracks}
              style={{ paddingTop: 24 }}
            />
          )}
        </View>
      }
    />
  );
};

const styles = StyleSheet.create({
  artistHeaderContainer: {
    flex: 1,
    marginBottom: 32,
  },
  artworkImageContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    height: 200,
  },
  artistImage: {
    width: '60%',
    height: '100%',
    resizeMode: 'cover',
    borderRadius: 128,
  },
  artistNameText: {
    ...defaultStyles.text,
    marginTop: 22,
    textAlign: 'center',
    fontSize: fontSize.lg,
    fontWeight: '800',
  },
});
