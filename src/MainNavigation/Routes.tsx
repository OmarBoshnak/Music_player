export const Routes = {
  Tabs: 'Tabs',
  SongsScreen: 'Song',
  ArtistScreen: 'Artist',
  PlaylistScreen: 'PlayList',
  FavoritesScreen: 'Favorites',
  PlayerScreen: 'Player',
} as const;

export type RootStackParamList = {
  [Routes.Tabs]: undefined;
  [Routes.SongsScreen]: undefined;
  [Routes.ArtistScreen]: { name: string };
  [Routes.PlaylistScreen]: undefined;
  [Routes.FavoritesScreen]: undefined;
  [Routes.PlayerScreen]: undefined;
};
