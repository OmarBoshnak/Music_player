import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { unknownTrackImageUrl } from '../constants/Images.ts';
import { horizontalScale, verticalScale } from '../utils/Scale.ts';
import { defaultStyles } from '../styles /defaultStyles.tsx';
import { colors } from '../constants/Tokens.ts';
import { Track, useActiveTrack, useIsPlaying } from 'react-native-track-player';
import Entypo from '@react-native-vector-icons/entypo';
import { LoaderKitView } from 'react-native-loader-kit';
import FontAwesome from '@react-native-vector-icons/fontawesome';

export type TrackListItemProps = {
  track: Track;
  onTrackSelect: (track: Track) => void;
};

const TrackListItem = ({
  track,
  onTrackSelect: handleTrackSelect,
}: TrackListItemProps) => {
  const isActiveTrack = useActiveTrack()?.url === track.url;

  const { playing } = useIsPlaying();

  return (
    <TouchableOpacity onPress={() => handleTrackSelect(track)}>
      <View style={styles.trackItemContainer}>
        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
          <Image
            source={{ uri: track.artwork ?? unknownTrackImageUrl }}
            style={{
              ...styles.trackArtWorkImage,
              opacity: isActiveTrack ? 0.6 : 1,
            }}
          />
          {isActiveTrack && playing ? (
            <LoaderKitView
              style={{
                position: 'absolute',
                width: 25,
                height: 25,
              }}
              name={'LineScaleParty'}
              animationSpeedMultiplier={1.0} // speed up/slow down animation, default: 1.0, larger is faster
              color={'red'} // Optional: color can be: 'red', 'green',... or '#ddd', '#ffffff',...
            />
          ) : (
            <FontAwesome
              name={'play'}
              color={colors.icon}
              size={25}
              style={styles.trackPlayingIconIndicator}
            />
          )}
        </View>
        <View style={styles.trackContainer}>
          <View style={{ width: '100%' }}>
            <Text numberOfLines={1} style={{ ...styles.trackTitleText }}>
              {track.title}
            </Text>
            {track.artist && (
              <Text numberOfLines={1} style={{ ...styles.trackArtistText }}>
                {track.artist}
              </Text>
            )}
          </View>
          <Entypo
            name={'dots-three-horizontal'}
            color={colors.icon}
            size={20}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  trackItemContainer: {
    flexDirection: 'row',
    columnGap: 14,
    alignItems: 'center',
    paddingRight: 20,
  },
  trackArtWorkImage: {
    height: verticalScale(50),
    width: horizontalScale(50),
    borderRadius: 8,
  },
  trackContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  trackTitleText: {
    ...defaultStyles.text,
    fontWeight: '600',
    maxWidth: '90%',
  },
  trackArtistText: {
    ...defaultStyles.text,
    color: colors.textMuted,
    fontSize: 14,
    marginTop: 4,
  },
  trackPlayingIconIndicator: {
    position: 'absolute',
  },
});

export default TrackListItem;
