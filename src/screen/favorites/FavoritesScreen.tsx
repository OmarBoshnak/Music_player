import { ScrollView, View } from 'react-native';
import { defaultStyles } from '../../styles /defaultStyles.tsx';
import TrackList from '../../component/TrackList.tsx';
import { useNavigationSearch } from '../../hooks/useNavigationSearch.tsx';
import { useMemo } from 'react';
import { selectFavorites } from '../../redux/selectors/librarySelectors.ts';
import { trackTitleFilter } from '../../helper/Filter.ts';
import { useSelector } from 'react-redux';
import { generateTracksListId } from '../../helper/miscellaneous.ts';

const FavoritesScreen = () => {
  const { search } = useNavigationSearch({
    searchBarOptions: {
      placeholder: 'Find the song',
    },
  });

  const favoritesTracks = useSelector(selectFavorites);

  const filteredFavoritesTracks = useMemo(() => {
    if (!search) return favoritesTracks;
    return favoritesTracks.filter(trackTitleFilter(search));
  }, [search, favoritesTracks]);

  return (
    <View style={defaultStyles.container}>
      <ScrollView contentInsetAdjustmentBehavior={'automatic'}>
        <TrackList
          id={generateTracksListId('favorites', search)}
          scrollEnabled={false}
          tracks={filteredFavoritesTracks}
        />
      </ScrollView>
    </View>
  );
};

export default FavoritesScreen;
