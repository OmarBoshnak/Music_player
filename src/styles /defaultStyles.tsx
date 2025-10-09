import { StyleSheet } from 'react-native';
import { colors, fontSize } from '../constants/Tokens.ts';
import { horizontalScale, verticalScale } from '../utils/Scale.ts';

export const defaultStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
  },
  text: {
    fontSize: fontSize.base,
    color: colors.text,
  },
});

export const utilsStyles = StyleSheet.create({
  centeredRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  slider: {
    height: horizontalScale(7),
    borderRadius: 16,
  },
  itemSeprator: {
    borderColor: colors.textMuted,
    borderWidth: StyleSheet.hairlineWidth,
    opacity: 0.3,
  },
  emptyContentText: {
    ...defaultStyles.text,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: verticalScale(20),
  },
  emptyContentImage: {
    width: horizontalScale(200),
    height: verticalScale(200),
    alignSelf: 'center',
    marginTop: verticalScale(20),
    opacity: 0.3,
  },
});
