import { PlaylistTracksList } from '../../component/PlaylistTracksList';
import { PlaylistsList } from '../../component/PlaylistsList';
import { StackScreenWithSearchBar } from '../../constants/Layout';
import { colors, screenPadding } from '../../constants/Tokens';
import { playlistNameFilter } from '../../helper/Filter';
import { Playlist } from '../../helper/types';
import { useNavigationSearch } from '../../hooks/useNavigationSearch';
import { usePlaylists } from '../../redux/selectors/librarySelectors';
import { defaultStyles } from '../../styles/defaultStyles';
import { useNavigation, useRoute } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect, useMemo } from 'react';
import { ScrollView, View } from 'react-native';

const PlaylistsListScreen = () => {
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
					paddingHorizontal: screenPadding.horizontal,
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

const PlaylistDetailScreen = () => {
	const route = useRoute<any>();
	const navigation = useNavigation<any>();
	const { name: playlistName } = route.params || {};

	const { playlists } = usePlaylists();

	const playlist = playlists.find((playlist) => playlist.name === playlistName);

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
				style={{ paddingHorizontal: screenPadding.horizontal }}
			>
				<PlaylistTracksList playlist={playlist} />
			</ScrollView>
		</View>
	);
};

const Stack = createNativeStackNavigator();

const PlaylistScreen = () => {
	return (
		<View style={defaultStyles.container}>
			<Stack.Navigator>
				<Stack.Screen
					name="Playlists"
					component={PlaylistsListScreen}
					options={{
						...StackScreenWithSearchBar,
						headerTitle: 'Playlists',
					}}
				/>

				<Stack.Screen
					name="PlaylistDetail"
					component={PlaylistDetailScreen}
					options={{
						headerTitle: '',
						headerBackVisible: true,
						headerStyle: {
							backgroundColor: colors.background,
						},
						headerTintColor: colors.primary,
					}}
				/>
			</Stack.Navigator>
		</View>
	);
};

export default PlaylistScreen;
