import { SafeAreaView } from 'react-native-safe-area-context';
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { defaultStyles, utilsStyles } from '../../styles/defaultStyles.tsx';
import { useNavigationSearch } from '../../hooks/useNavigationSearch.tsx';
import { useArtists } from '../../redux/selectors/librarySelectors.ts';
import React, { useMemo } from 'react';
import { artistNameFilter } from '../../helper/Filter.ts';
import { unknownArtistImageUrl } from '../../constants/Images.ts';
import { Link } from '@react-navigation/native';
import ArtistDetailScreen from './name.tsx';

const ItemSeprattorComponent = () => {
  return (
    <View
      style={[utilsStyles.itemSeprator, { marginLeft: 50, marginVertical: 12 }]}
    />
  );
};

const ArtistScreen = () => {
  const { search } = useNavigationSearch({
    searchBarOptions: {
      placeholder: 'Find in artists...',
    },
  });
  const artists = useArtists();

  const filteredArtists = useMemo(() => {
    if (!search) return artists;

    return artists.filter(artistNameFilter(search));
  }, [artists, search]);

  return (
    <SafeAreaView style={defaultStyles.container}>
      <ArtistDetailScreen />
      <ScrollView
        style={{ paddingHorizontal: 5 }}
        contentInsetAdjustmentBehavior={'automatic'}
      >
        <FlatList
          contentContainerStyle={{ paddingTop: 10, paddingBottom: 120 }}
          scrollEnabled={false}
          ItemSeparatorComponent={ItemSeprattorComponent}
          ListFooterComponent={ItemSeprattorComponent}
          ListEmptyComponent={
            <View>
              <Text>No Artist Found</Text>
              <Image
                source={{ uri: unknownArtistImageUrl }}
                style={utilsStyles.emptyContentImage}
              />
            </View>
          }
          data={filteredArtists}
          renderItem={({ item: artist }) => {
            return (
              <Link href={`/artists/${artist.name}`}>
                <TouchableOpacity activeOpacity={0.8}>
                  <View style={styles.artistItemContainer}>
                    <View>
                      <Image
                        source={{ uri: unknownArtistImageUrl }}
                        style={styles.artistImage}
                      />
                    </View>

                    <View style={{ width: '100%' }}>
                      <Text numberOfLines={1} style={styles.artistNameText}>
                        {artist.name}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              </Link>
            );
          }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  artistItemContainer: {
    flexDirection: 'row',
    columnGap: 14,
    alignItems: 'center',
  },
  artistImage: {
    borderRadius: 32,
    width: 40,
    height: 40,
  },
  artistNameText: {
    ...defaultStyles.text,
    fontSize: 17,
    maxWidth: '80%',
  },
});

export default ArtistScreen;
