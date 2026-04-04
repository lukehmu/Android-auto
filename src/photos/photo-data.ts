import type { ImageSourcePropType } from "react-native";

export interface Photo {
  id: string;
  title: string;
  uri: string;
  thumbnail: ImageSourcePropType;
}

// Placeholder photos using picsum.photos for demo purposes.
// In production, these would come from the device's photo library.
const PLACEHOLDER_PHOTOS: Photo[] = Array.from({ length: 12 }, (_, i) => ({
  id: `photo-${i + 1}`,
  title: `Photo ${i + 1}`,
  uri: `https://picsum.photos/seed/${i + 1}/800/600`,
  thumbnail: { uri: `https://picsum.photos/seed/${i + 1}/200/200` },
}));

export function getPhotos(): Photo[] {
  return PLACEHOLDER_PHOTOS;
}
