import "./global.css";

import { useCallback, useEffect, useState } from "react";
import { SafeAreaView } from "react-native";
import { AndroidAutoModule } from "./src/android-auto/module";
import { Slideshow } from "./src/photos/slideshow";

export default function App() {
  const [autoIndex, setAutoIndex] = useState(0);

  useEffect(() => {
    AndroidAutoModule.onPhotoSelect = (index: number) => {
      setAutoIndex(index);
    };
    AndroidAutoModule.setup();
    return () => AndroidAutoModule.teardown();
  }, []);

  const handleIndexChange = useCallback((index: number) => {
    setAutoIndex(index);
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-black">
      <Slideshow initialIndex={autoIndex} onIndexChange={handleIndexChange} />
    </SafeAreaView>
  );
}
