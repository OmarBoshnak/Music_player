// src/MainNavigation/MainNavigation.tsx

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList, Routes } from './Routes.tsx';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import SongsScreen from '../screen/songs/SongsScreen.tsx';
import FavoritesScreen from '../screen/favorites/FavoritesScreen.tsx';
import {
  PlaylistDetailScreen,
  PlaylistsListScreen,
} from '../screen/playlist/PlayListScreen.tsx';
import ArtistScreen from '../screen/artist/ArtistScreen.tsx';
import { colors, fontSize } from '../constants/Tokens.ts';
import { BlurView } from '@react-native-community/blur';
import { StyleSheet } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import { StackScreenWithSearchBar } from '../constants/Layout.ts';
import { FloatingPlayer } from '../component/FloatingPlayer.tsx';
import PlayerScreen from '../screen/PlayerScreen/PlayerScreen.tsx';
import FontAwesome from '@react-native-vector-icons/fontawesome';

const Stack = createNativeStackNavigator<RootStackParamList>();

const MainNavigation = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={Routes.Tabs}
        component={TabNavigation}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={Routes.PlayerScreen}
        component={PlayerScreen}
        options={{
          presentation: 'card',
          gestureEnabled: true,
          gestureDirection: 'vertical',
          animationDuration: 400,
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default MainNavigation;

const Tab = createBottomTabNavigator();

export const TabNavigation = () => {
  return (
    <>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: colors.primary,
          tabBarLabelStyle: {
            fontSize: fontSize.xs,
            fontWeight: '500',
          },
          tabBarStyle: {
            position: 'absolute',
            borderTopRightRadius: 20,
            borderTopLeftRadius: 20,
            borderTopWidth: 0,
            paddingTop: 8,
          },
          tabBarBackground: () => (
            <BlurView
              blurType={'dark'}
              blurAmount={10}
              style={StyleSheet.absoluteFill}
            />
          ),
        }}
      >
        <Tab.Screen
          name={Routes.FavoritesScreen}
          component={FavoritesStack}
          options={{
            headerShown: false,
            tabBarIcon: ({ color }) => (
              <FontAwesome name={'heart'} size={20} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name={Routes.PlaylistScreen}
          component={PlaylistStack}
          options={{
            headerShown: false,
            tabBarIcon: ({ color }) => (
              <MaterialIcons name={'playlist-play'} size={25} color={color} />
            ),
          }}
        />

        {/* ٢. استخدام الـ Stack المخصص هنا */}
        <Tab.Screen
          name={Routes.SongsScreen}
          component={SongsStack}
          options={{
            headerShown: false,
            tabBarIcon: ({ color }) => (
              <MaterialIcons name={'music-note'} size={20} color={color} />
            ),
          }}
        />

        <Tab.Screen
          name={Routes.ArtistScreen}
          component={ArtistStack}
          options={{
            headerShown: false,
            tabBarIcon: ({ color }) => (
              <FontAwesome6 name={'user'} size={18} color={color} />
            ),
          }}
        />
      </Tab.Navigator>

      <FloatingPlayer
        style={{
          position: 'absolute',
          left: 8,
          right: 8,
          bottom: 78,
        }}
      />
    </>
  );
};

const StackForSongs = createNativeStackNavigator();

const SongsStack = () => {
  return (
    <StackForSongs.Navigator
      screenOptions={{
        ...StackScreenWithSearchBar,
      }}
    >
      <StackForSongs.Screen
        name="SongsList"
        component={SongsScreen}
        options={{
          headerTitle: 'Songs',
        }}
      />
    </StackForSongs.Navigator>
  );
};

const StackForFavorites = createNativeStackNavigator();

const FavoritesStack = () => {
  return (
    <StackForFavorites.Navigator
      screenOptions={{
        ...StackScreenWithSearchBar,
      }}
    >
      <StackForFavorites.Screen
        name="FavoritesList"
        component={FavoritesScreen}
        options={{
          headerTitle: 'Favorites',
        }}
      />
      {/* Add more screens here if needed */}
    </StackForFavorites.Navigator>
  );
};

const StackForArtist = createNativeStackNavigator();

const ArtistStack = () => {
  return (
    <StackForArtist.Navigator screenOptions={{ ...StackScreenWithSearchBar }}>
      <StackForArtist.Screen
        name={Routes.ArtistScreen}
        component={ArtistScreen}
        options={{ headerTitle: 'Artists' }}
      />
    </StackForArtist.Navigator>
  );
};

const StackForPlaylists = createNativeStackNavigator();

const PlaylistStack = () => {
  return (
    <StackForPlaylists.Navigator>
      <StackForPlaylists.Screen
        name="Playlists"
        component={PlaylistsListScreen}
        options={{
          ...StackScreenWithSearchBar,
          headerTitle: 'Playlists',
        }}
      />

      <StackForPlaylists.Screen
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
    </StackForPlaylists.Navigator>
  );
};
