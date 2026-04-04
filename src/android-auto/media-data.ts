export interface MediaItem {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  artwork?: string;
}

export const mediaData: MediaItem[] = [
  {
    id: "1",
    title: "Sample Track One",
    artist: "Artist A",
    album: "Album One",
    duration: 210,
  },
  {
    id: "2",
    title: "Sample Track Two",
    artist: "Artist B",
    album: "Album Two",
    duration: 185,
  },
  {
    id: "3",
    title: "Sample Track Three",
    artist: "Artist C",
    album: "Album Three",
    duration: 240,
  },
];
