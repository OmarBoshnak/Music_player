import unknownArtistImage from '../../assets/images/unknown_artist.png';
import unknownTrackImage from '../../assets/images/unknown_track.png';
import { Image } from 'react-native';

export const unknownTrackImageUrl =
  Image.resolveAssetSource(unknownTrackImage).uri;
export const unknownArtistImageUrl =
  Image.resolveAssetSource(unknownArtistImage).uri;
