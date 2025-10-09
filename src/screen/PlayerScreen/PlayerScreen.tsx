import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';
import { defaultStyles } from '../../styles /defaultStyles.tsx';
import { colors, fontSize, screenPadding } from '../../constants/Tokens.ts';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useActiveTrack } from 'react-native-track-player';
import { unknownTrackImageUrl } from '../../constants/Images.ts';
import { MovingText } from '../../component/MovingText.tsx';
import FontAwesome from '@react-native-vector-icons/fontawesome';
import { PlayerProgressBar } from '../../component/PlayerProgressBar.tsx';
import { PlayerControls } from '../../component/PlayerControls.tsx';
import { PlayerVolumeBar } from '../../component/PlayerVolumeBar.tsx';
import { verticalScale } from '../../utils/Scale.ts';
import { PlayerRepeatToggle } from '../../component/PlayerRepeatToggle.tsx';
import { usePlayerBackground } from '../../hooks/usePlayerBackground.tsx';
import LinearGradient from 'react-native-linear-gradient';

const PlayerScreen = () => {
  const { top, bottom } = useSafeAreaInsets();
  const activeTrack = useActiveTrack();
  const { imageColors } = usePlayerBackground(
    activeTrack?.artwork ?? unknownTrackImageUrl,
  );

  const isFavorite = false;
  const toggleFavorite = () => {};
  if (!activeTrack) {
    return (
      <View style={[defaultStyles.container, { justifyContent: 'center' }]}>
        <ActivityIndicator color={colors.icon} />
      </View>
    );
  }
  return (
    <LinearGradient
      style={{ flex: 1 }}
      colors={
        imageColors
          ? [imageColors.background, imageColors.primary]
          : [colors.background]
      }
    >
      <View style={styles.overlayContainer}>
        <DimissPlayerSymbol />

        <View style={{ flex: 1, marginTop: top + 70, marginBottom: bottom }}>
          <View style={styles.artworkImageContainer}>
            <Image
              source={{ uri: activeTrack.artwork ?? unknownTrackImageUrl }}
              resizeMode={'cover'}
              style={styles.artworkImage}
            />
          </View>
          <View style={{ flex: 1 }}>
            <View style={{ marginTop: 'auto' }}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <View style={styles.trackTitleContainer}>
                  <MovingText
                    text={activeTrack.title ?? ''}
                    animationThreshold={30}
                    style={styles.trackTitle}
                  />
                </View>
                <FontAwesome
                  name={isFavorite ? 'heart' : 'heart-o'}
                  size={20}
                  color={isFavorite ? colors.primary : colors.icon}
                  style={{ marginHorizontal: 14 }}
                  onPress={toggleFavorite}
                />
              </View>
              {activeTrack.artist && (
                <Text
                  numberOfLines={1}
                  style={[styles.trackArtistText, { marginTop: 6 }]}
                >
                  {activeTrack.artist}
                </Text>
              )}
            </View>
            <PlayerProgressBar style={{ marginVertical: verticalScale(10) }} />
            <PlayerControls style={{ marginVertical: verticalScale(20) }} />
          </View>
          <PlayerVolumeBar style={{ marginVertical: verticalScale(20) }} />
          <View style={styles.centeredRow}>
            <PlayerRepeatToggle
              size={30}
              style={{ marginBottom: verticalScale(8) }}
            />
          </View>
        </View>
      </View>
    </LinearGradient>
  );
};

const DimissPlayerSymbol = () => {
  const { top } = useSafeAreaInsets();

  return (
    <View
      style={{
        position: 'absolute',
        top: top + 8,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'center',
      }}
    >
      <View
        accessible={false}
        style={{
          width: 50,
          height: 8,
          borderRadius: 8,
          backgroundColor: '#fff',
          opacity: 0.7,
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  overlayContainer: {
    ...defaultStyles.container,
    paddingHorizontal: screenPadding.horizontal,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  artworkImageContainer: {
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.44,
    shadowRadius: 11.0,
    flexDirection: 'row',
    justifyContent: 'center',
    height: '45%',
  },
  artworkImage: {
    height: '100%',
    width: '100%',
    resizeMode: 'cover',
    borderRadius: 12,
  },
  trackTitleContainer: {
    flex: 1,
    overflow: 'hidden',
  },
  trackTitle: {
    ...defaultStyles.text,
    fontSize: 22,
    fontWeight: '700',
  },
  trackArtistText: {
    ...defaultStyles.text,
    fontSize: fontSize.base,
    opacity: 0.8,
    maxWidth: '90%',
  },
  centeredRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default PlayerScreen;
