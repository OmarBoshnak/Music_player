import { RouteProp, useRoute } from '@react-navigation/core';
import { useNavigation } from '@react-navigation/native';
import { useArtists } from '../../redux/selectors/librarySelectors.ts';
import { useEffect } from 'react';
import { ScrollView, View } from 'react-native';
import { ArtistsTracksList } from '../../component/ArtistsTracksList.tsx';
import { screenPadding } from '../../constants/Tokens.ts';

type ParamList = {
  ArtistDetail: { name: string };
};

const ArtistDetailScreen = () => {
  const route = useRoute<RouteProp<ParamList, 'ArtistDetail'>>();
  const navigation = useNavigation();

  const artistName = route.params?.name;

  const artists = useArtists();
  const artist = artists.find(artist => artist.name === artistName);

  useEffect(() => {
    if (!artist) {
      console.log(`Artist ${artistName} not found`);

      if (navigation.canGoBack()) {
        navigation.goBack();
      }
    }
  }, [artist, artistName, navigation]);

  if (!artist) return null;

  return (
    <View>
      <ScrollView
        contentInsetAdjustmentBehavior={'automatic'}
        style={{ paddingHorizontal: screenPadding.horizontal }}
      >
        <ArtistsTracksList artist={artist} />
      </ScrollView>
    </View>
  );
};

export default ArtistDetailScreen;
