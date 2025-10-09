import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../store.ts';
import { Artist, Playlist } from '../../helper/types.ts';
import { useAppDispatch, useAppSelector } from '../../hooks/reduxHooks.tsx';
import { addToPlaylist, toggleTrackFavorite } from '../slices/librarySlice';
import { Track } from 'react-native-track-player';
import { unknownTrackImageUrl } from '../../constants/Images.ts';

// Basic selectors
const selectTracks = (state: RootState) => state.library.tracks;

// Memoized selectors
export const selectFavorites = createSelector([selectTracks], tracks =>
  tracks.filter(track => track.rating === 1),
);

export const selectArtists = createSelector([selectTracks], tracks => {
  return tracks.reduce((acc, track) => {
    const existingArtist = acc.find(artist => artist.name === track.artist);
    if (existingArtist) {
      existingArtist.tracks.push(track);
    } else {
      acc.push({
        name: track.artist ?? 'Unknown',
        tracks: [track],
      });
    }
    return acc;
  }, [] as Artist[]);
});

export const selectPlaylists = createSelector([selectTracks], tracks => {
  return tracks.reduce((acc, track) => {
    track.playlist?.forEach(playlistName => {
      const existingPlaylist = acc.find(
        playlist => playlist.name === playlistName,
      );
      if (existingPlaylist) {
        existingPlaylist.tracks.push(track);
      } else {
        acc.push({
          name: playlistName,
          tracks: [track],
          artworkPreview: track.artwork ?? unknownTrackImageUrl,
        });
      }
    });
    return acc;
  }, [] as Playlist[]);
});

// Custom hooks
export const useTracks = () => {
  return useAppSelector(selectTracks);
};

export const useFavorites = () => {
  const favorites = useAppSelector(selectFavorites);
  const dispatch = useAppDispatch();

  const toggleFavorite = (track: Track) => {
    dispatch(toggleTrackFavorite(track));
  };

  return {
    favorites,
    toggleTrackFavorite: toggleFavorite,
  };
};

export const useArtists = () => {
  return useAppSelector(selectArtists);
};

export const usePlaylists = () => {
  const playlists = useAppSelector(selectPlaylists);
  const dispatch = useAppDispatch();

  const addToPlaylistHandler = (track: Track, playlistName: string) => {
    dispatch(addToPlaylist({ track, playlistName }));
  };

  return {
    playlists,
    addToPlaylist: addToPlaylistHandler,
  };
};
