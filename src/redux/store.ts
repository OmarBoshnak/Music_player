import { configureStore } from '@reduxjs/toolkit';
import libraryReducer from './slices/librarySlice';
import queueReducer from './slices/queueSlice.ts';

export const store = configureStore({
  reducer: {
    library: libraryReducer,
    queue: queueReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
