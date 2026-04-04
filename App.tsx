import "./global.css";

import React, { useEffect } from "react";
import { SafeAreaView, Text, View } from "react-native";
import { AndroidAutoModule } from "./src/android-auto/module";

export default function App() {
  useEffect(() => {
    AndroidAutoModule.setup();
    return () => AndroidAutoModule.teardown();
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-gray-900">
      <View className="flex-1 items-center justify-center px-6">
        <Text className="text-3xl font-bold text-white mb-2">
          Android Auto App
        </Text>
        <Text className="text-base text-gray-400 text-center">
          This app provides a media experience for Android Auto. Connect your
          phone to a car display to get started.
        </Text>
      </View>
    </SafeAreaView>
  );
}
