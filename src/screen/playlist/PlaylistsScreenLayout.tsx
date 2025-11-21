import { StackScreenWithSearchBar } from '../../constants/Layout';
import { colors } from '../../constants/Tokens';
import { defaultStyles } from '../../styles/defaultStyles';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View } from 'react-native';
import PlaylistsScreen from './PlaylistsScreen';
import PlaylistScreen from './PlaylistScreen';

const Stack = createNativeStackNavigator();

const PlaylistsScreenLayout = () => {
	return (
		<View style={defaultStyles.container}>
			<Stack.Navigator>
				<Stack.Screen
					name="Playlists"
					component={PlaylistsScreen}
					options={{
						...StackScreenWithSearchBar,
						headerTitle: 'Playlists',
					}}
				/>

				<Stack.Screen
					name="PlaylistScreen"
					component={PlaylistScreen}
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
	)
}

export default PlaylistsScreenLayout
