// src/screen/songs/SongsScreen.tsx

import { ScrollView } from 'react-native';
import { defaultStyles } from '../../styles /defaultStyles.tsx';
import { SafeAreaView } from 'react-native-safe-area-context';
import TrackList from '../../component/TrackList.tsx';
import { useNavigationSearch } from '../../hooks/useNavigationSearch.tsx';
import { useMemo } from 'react';
import library from '../../../assets/data/library.json';
import { trackTitleFilter } from '../../helper/Filter.ts';
import { useTracks } from '../../redux/selectors/librarySelectors.ts';
import { generateTracksListId } from '../../helper/miscellaneous.ts';

const SongsScreen = () => {
  const { search } = useNavigationSearch({
    searchBarOptions: {
      placeholder: 'Find the song',
    },
  });

  const tracks = useTracks();

  const filteredTracks = useMemo(() => {
    if (!search) return tracks;
    return library.filter(trackTitleFilter(search));
  }, [search, tracks]);

  return (
    <SafeAreaView style={defaultStyles.container}>
      <ScrollView contentInsetAdjustmentBehavior={'automatic'}>
        <TrackList
          id={generateTracksListId('favorites', search)}
          tracks={filteredTracks}
          scrollEnabled={false}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default SongsScreen;
