import { horizontalScale, scaleFontSize } from '../utils/Scale.ts';

export const colors = {
  primary: '#fc3c44',
  background: '#000',
  text: '#fff',
  textMuted: '#9ca3af',
  icon: '#fff',
  maximumTrackTintColor: 'rgba(255,255,255,0.4)',
  minimumTrackTintColor: 'rgba(255,255,255,0.6)',
};

export const fontSize = {
  xs: scaleFontSize(12),
  sm: scaleFontSize(16),
  base: scaleFontSize(20),
  lg: scaleFontSize(25),
};

export const screenPadding = {
  horizontal: horizontalScale(24),
};
