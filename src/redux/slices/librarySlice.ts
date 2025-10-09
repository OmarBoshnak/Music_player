import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import library from '../../../assets/data/library.json';
import { TrackWithPlaylist } from '../../helper/types.ts';
import { Track } from 'react-native-track-player';

interface LibraryState {
  tracks: TrackWithPlaylist[];
}

const initialState: LibraryState = {
  tracks: library,
};

const librarySlice = createSlice({
  name: 'library',
  initialState,
  reducers: {
    toggleTrackFavorite: (state, action: PayloadAction<Track>) => {
      const track = action.payload;
      state.tracks = state.tracks.map(currentTrack => {
        if (currentTrack.url === track.url) {
          return {
            ...currentTrack,
            rating: currentTrack.rating === 1 ? 0 : 1,
          };
        }
        return currentTrack;
      });
    },
    addToPlaylist: (
      state,
      action: PayloadAction<{ track: Track; playlistName: string }>,
    ) => {
      const { track, playlistName } = action.payload;
      state.tracks = state.tracks.map(currentTrack => {
        if (currentTrack.url === track.url) {
          return {
            ...currentTrack,
            playlist: [...(currentTrack.playlist ?? []), playlistName],
          };
        }
        return currentTrack;
      });
    },
  },
});

export const { toggleTrackFavorite, addToPlaylist } = librarySlice.actions;
export default librarySlice.reducer;
