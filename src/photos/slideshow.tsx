import { useCallback, useEffect, useRef, useState } from "react";
import {
  FlatList,
  Image,
  type ListRenderItemInfo,
  Pressable,
  Text,
  View,
} from "react-native";
import { getPhotos, type Photo } from "./photo-data";

const AUTOPLAY_INTERVAL = 4000;

interface SlideshowProps {
  initialIndex?: number;
  onIndexChange?: (index: number) => void;
}

export function Slideshow({ initialIndex = 0, onIndexChange }: SlideshowProps) {
  const photos = getPhotos();
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [playing, setPlaying] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const current = photos[currentIndex];

  const goTo = useCallback(
    (index: number) => {
      const next = (index + photos.length) % photos.length;
      setCurrentIndex(next);
      onIndexChange?.(next);
    },
    [photos.length, onIndexChange],
  );

  const prev = useCallback(() => goTo(currentIndex - 1), [currentIndex, goTo]);
  const next = useCallback(() => goTo(currentIndex + 1), [currentIndex, goTo]);

  useEffect(() => {
    if (playing) {
      timerRef.current = setInterval(next, AUTOPLAY_INTERVAL);
      return () => {
        if (timerRef.current) clearInterval(timerRef.current);
      };
    }
  }, [playing, next]);

  // Sync with external index changes (e.g. from Android Auto)
  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);

  const renderThumbnail = useCallback(
    ({ item, index }: ListRenderItemInfo<Photo>) => (
      <Pressable onPress={() => goTo(index)} className="mx-1">
        <Image
          source={{ uri: item.uri }}
          className={`w-16 h-16 rounded-lg ${
            index === currentIndex
              ? "border-2 border-white"
              : "border border-gray-600 opacity-60"
          }`}
        />
      </Pressable>
    ),
    [currentIndex, goTo],
  );

  if (!current) return null;

  return (
    <View className="flex-1 bg-black">
      {/* Main photo */}
      <View className="flex-1 justify-center items-center px-4">
        <Image
          source={{ uri: current.uri }}
          className="w-full h-full rounded-2xl"
          resizeMode="contain"
        />
      </View>

      {/* Title */}
      <Text className="text-white text-center text-lg font-semibold py-2">
        {current.title}
      </Text>

      {/* Controls */}
      <View className="flex-row justify-center items-center gap-6 py-3">
        <Pressable
          onPress={prev}
          className="bg-gray-800 rounded-full w-12 h-12 items-center justify-center"
        >
          <Text className="text-white text-xl">{"<"}</Text>
        </Pressable>

        <Pressable
          onPress={() => setPlaying(!playing)}
          className="bg-blue-600 rounded-full w-14 h-14 items-center justify-center"
        >
          <Text className="text-white text-lg font-bold">
            {playing ? "||" : "▶"}
          </Text>
        </Pressable>

        <Pressable
          onPress={next}
          className="bg-gray-800 rounded-full w-12 h-12 items-center justify-center"
        >
          <Text className="text-white text-xl">{">"}</Text>
        </Pressable>
      </View>

      {/* Counter */}
      <Text className="text-gray-400 text-center text-sm pb-1">
        {currentIndex + 1} / {photos.length}
      </Text>

      {/* Thumbnail strip */}
      <View className="h-20 pb-2">
        <FlatList
          data={photos}
          renderItem={renderThumbnail}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="px-4 items-center"
        />
      </View>
    </View>
  );
}
