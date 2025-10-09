import { FlatList, FlatListProps, Image, Text, View } from 'react-native';
import TrackListItem from './TrackListItem.tsx';
import { utilsStyles } from '../styles /defaultStyles.tsx';
import { horizontalScale, verticalScale } from '../utils/Scale.ts';
import TrackPlayer, { Track } from 'react-native-track-player';
import { unknownTrackImageUrl } from '../constants/Images.ts';
import { useQueue } from '../redux/selectors/queueSelectors.ts';
import { useRef } from 'react';
import { QueueControls } from './QueueControls.tsx';

export type TrackListProps = Partial<FlatListProps<Track>> & {
  id: string;
  tracks: Track[];
  hideQueueControls?: boolean;
};

const ItemDivider = () => (
  <View
    style={{
      ...utilsStyles.itemSeprator,
      marginVertical: verticalScale(10),
      marginLeft: horizontalScale(60),
    }}
  />
);

const TrackList = ({
  id,
  tracks,
  hideQueueControls = false,
  ...flatlistProps
}: TrackListProps) => {
  const queueOffset = useRef(0);
  const { activeQueueId, setActiveQueueId } = useQueue();

  const handleTrackSelect = async (selectedTrack: Track) => {
    const trackIndex = tracks.findIndex(
      track => track.url === selectedTrack.url,
    );

    if (trackIndex === -1) return;
    const isChangeQueue = id !== activeQueueId;
    if (isChangeQueue) {
      const beforeTracks = tracks.slice(0, trackIndex);
      const afterTracks = tracks.slice(trackIndex + 1);

      await TrackPlayer.reset();

      await TrackPlayer.add(selectedTrack);
      await TrackPlayer.add(afterTracks);
      await TrackPlayer.add(beforeTracks);

      await TrackPlayer.play();

      queueOffset.current = trackIndex;
      setActiveQueueId(id);
    } else {
      const nextTrackIndex =
        trackIndex - queueOffset.current < 0
          ? tracks.length + trackIndex - queueOffset.current
          : trackIndex - queueOffset.current;

      await TrackPlayer.skip(nextTrackIndex);
      TrackPlayer.play();
    }
  };

  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      data={tracks}
      ListEmptyComponent={
        <View>
          <Text style={utilsStyles.emptyContentText}>No Songs Found</Text>
          <Image
            source={{ uri: unknownTrackImageUrl }}
            style={utilsStyles.emptyContentImage}
          />
        </View>
      }
      contentContainerStyle={{
        paddingTop: verticalScale(10),
        paddingBottom: verticalScale(128),
      }}
      ListHeaderComponent={
        !hideQueueControls ? (
          <QueueControls tracks={tracks} style={{ paddingBottom: 20 }} />
        ) : undefined
      }
      ListFooterComponent={ItemDivider}
      ItemSeparatorComponent={ItemDivider}
      renderItem={({ item: track }) => (
        <TrackListItem track={track} onTrackSelect={handleTrackSelect} />
      )}
      {...flatlistProps}
    />
  );
};

export default TrackList;
