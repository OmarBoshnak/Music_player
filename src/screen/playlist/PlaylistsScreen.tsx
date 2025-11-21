import { PlaylistsList } from '../../component/PlaylistsList';
import { screenPadding } from '../../constants/Tokens';
import { playlistNameFilter } from '../../helper/Filter';
import { Playlist } from '../../helper/types';
import { useNavigationSearch } from '../../hooks/useNavigationSearch';
import { usePlaylists } from '../../redux/selectors/librarySelectors';
import { defaultStyles } from '../../styles/defaultStyles';
import { useNavigation } from '@react-navigation/native';
import { useMemo } from 'react';
import { ScrollView, View } from 'react-native';

const PlaylistsScreen = () => {
	const navigation = useNavigation<any>();

	const { search } = useNavigationSearch({
		searchBarOptions: {
			placeholder: 'Find in playlists',
		},
	})

	const { playlists } = usePlaylists()

	const filteredPlaylists = useMemo(() => {
		return playlists.filter(playlistNameFilter(search))
	}, [playlists, search])

	const handlePlaylistPress = (playlist: Playlist) => {
		navigation.navigate('PlaylistScreen', { name: playlist.name });
	}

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
	)
}

export default PlaylistsScreen
