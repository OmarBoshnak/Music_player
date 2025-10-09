import { View, ViewProps } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';
import { colors } from '../constants/Tokens.ts';
import { Slider } from 'react-native-awesome-slider';
import { utilsStyles } from '../styles /defaultStyles.tsx';
import { useTrackPlayerVolume } from '../hooks/useTrackPlayerVolume.tsx';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';

export const PlayerVolumeBar = ({ style }: ViewProps) => {
  const progress = useSharedValue(0);
  const min = useSharedValue(0);
  const max = useSharedValue(1);

  const { volume, updateVolume } = useTrackPlayerVolume();

  progress.value = volume ?? 0;

  return (
    <View style={style}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <FontAwesome6
          name={'volume-low'}
          size={20}
          color={colors.icon}
          style={{ opacity: 0.8 }}
        />

        <View style={{ flex: 1, flexDirection: 'row', paddingHorizontal: 10 }}>
          <Slider
            progress={progress}
            minimumValue={min}
            maximumValue={max}
            containerStyle={utilsStyles.slider}
            thumbWidth={0}
            renderBubble={() => null}
            theme={{
              maximumTrackTintColor: colors.maximumTrackTintColor,
              minimumTrackTintColor: colors.minimumTrackTintColor,
            }}
            onValueChange={async value => {
              updateVolume(value);
            }}
          />
        </View>
        <FontAwesome6
          name={'volume-high'}
          size={20}
          color={colors.icon}
          style={{ opacity: 0.8 }}
        />
      </View>
    </View>
  );
};
