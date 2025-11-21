import { PlaylistTracksList } from '../../component/PlaylistTracksList';
import { screenPadding } from '../../constants/Tokens';
import { usePlaylists } from '../../redux/selectors/librarySelectors';
import { defaultStyles } from '../../styles/defaultStyles';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ScrollView, View } from 'react-native';
import { useEffect } from 'react';

const PlaylistScreen = () => {
	const route = useRoute<any>();
	const navigation = useNavigation<any>();
	const { name: playlistName } = route.params || {};

	const { playlists } = usePlaylists()

	const playlist = playlists.find((playlist) => playlist.name === playlistName)

	useEffect(() => {
		if (!playlist) {
			console.warn(`Playlist ${playlistName} was not found!`)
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
	)
}

export default PlaylistScreen
