import { Event, useTrackPlayerEvents } from 'react-native-track-player';

const event = [
  Event.PlaybackState,
  Event.PlaybackError,
  Event.PlaybackActiveTrackChanged,
];

export const useLogTrackPlayerState = () => {
  useTrackPlayerEvents(event, async event => {
    if (event.type === Event.PlaybackError) {
      console.warn('An Error Occured: ', event);
    }
    if (event.type === Event.PlaybackState) {
      console.log('Playback State: ', event.state);
    }
    if (event.type === Event.PlaybackActiveTrackChanged) {
      console.log('Active Track Changed: ', event.index);
    }
  });
};
