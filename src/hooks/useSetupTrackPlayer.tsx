import TrackPlayer, { RepeatMode } from 'react-native-track-player';
import { useEffect, useRef } from 'react';

const setupPlayer = async () => {
  await TrackPlayer.setupPlayer({
    maxCacheSize: 1024 * 10,
  });

  await TrackPlayer.setVolume(0.5);
  await TrackPlayer.setRepeatMode(RepeatMode.Queue);
};

export const useSetupTrackPlayer = ({ onload }: { onload?: () => void }) => {
  const isInitialized = useRef(false);
  useEffect(() => {
    setupPlayer()
      .then(() => {
        isInitialized.current = true;
        onload?.();
      })
      .catch(error => {
        isInitialized.current = false;
        console.log(error);
      });
  }, [onload]);
};
