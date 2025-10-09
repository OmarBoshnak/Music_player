import {
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewProps,
} from 'react-native';
import { useActiveTrack } from 'react-native-track-player';
import { unknownTrackImageUrl } from '../constants/Images.ts';
import { defaultStyles } from '../styles /defaultStyles.tsx';
import { PlayPauseButton, SkipToNextButton } from './PlayerControls.tsx';
import { useLastActiveTrack } from '../hooks/useLastActiveTrack.tsx';
import { MovingText } from './MovingText.tsx';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList, Routes } from '../MainNavigation/Routes.tsx';
import { useNavigation } from '@react-navigation/native';

type NavigationProps = NativeStackNavigationProp<RootStackParamList>;

export const FloatingPlayer = ({ style }: ViewProps) => {
  const activeTrack = useActiveTrack();
  const lastActiveTrack = useLastActiveTrack();

  const navigation = useNavigation<NavigationProps>();

  const displayedTrack = activeTrack ?? lastActiveTrack;

  if (!displayedTrack) return null;

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={[styles.container, style]}
      onPress={() => navigation.navigate(Routes.PlayerScreen)}
    >
      <Image
        source={{ uri: displayedTrack.artwork ?? unknownTrackImageUrl }}
        style={styles.trackArtWorkImage}
      />
      <View style={styles.trackTitleContainer}>
        <MovingText
          text={displayedTrack.title ?? ''}
          animationThreshold={25}
          style={styles.trackTitle}
        />
      </View>
      <View style={styles.trackControlsContainer}>
        <PlayPauseButton iconSize={24} />
        <SkipToNextButton iconSize={22} />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#252525',
    padding: 8,
    borderRadius: 12,
    paddingVertical: 10,
    marginBottom: 10,
  },
  trackArtWorkImage: {
    width: 40,
    height: 40,
    borderRadius: 8,
  },
  trackTitleContainer: {
    flex: 1,
    overflow: 'hidden',
    marginLeft: 10,
  },
  trackTitle: {
    ...defaultStyles.text,
    fontSize: 18,
    fontWeight: '600',
    paddingLeft: 10,
  },
  trackControlsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 20,
    marginRight: 16,
    paddingLeft: 16,
  },
});
