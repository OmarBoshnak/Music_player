import { colors } from '../constants/Tokens.ts';
import { useEffect, useState } from 'react';
import { getPalette } from '@somesoap/react-native-image-palette';

export const usePlayerBackground = (imageUrl: string) => {
  const [imageColors, setImageColors] = useState<{
    primary: string;
    background: string;
  } | null>(null);

  useEffect(() => {
    if (!imageUrl) return;

    getPalette(imageUrl)
      .then(palette => {
        setImageColors({
          primary: palette.vibrant || colors.primary,
          background: palette.darkVibrant || colors.background,
        });
      })
      .catch(error => {
        console.error('Failed to extract palette:', error);
        setImageColors({
          primary: colors.primary,
          background: colors.background,
        });
      });
  }, [imageUrl]);

  return { imageColors };
};
