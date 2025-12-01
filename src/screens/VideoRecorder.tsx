import React, { useState } from "react";
import { View, Button, SafeAreaView } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Video } from "expo-av";

export default function VideoRecorder() {
  const [videoUri, setVideoUri] = useState<string | null>(null);

  const recordVideo = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      alert("Permissão para usar a câmera é necessária.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Videos,
      quality: 1
    });

    if (!result.canceled) {
      setVideoUri(result.assets[0].uri);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Button title="Gravar vídeo" onPress={recordVideo} />
      {videoUri && (
        <View style={{ marginTop: 16, width: 300, height: 200 }}>
          <Video
            source={{ uri: videoUri }}
            style={{ width: "100%", height: "100%" }}
            useNativeControls
            resizeMode="contain"
          />
        </View>
      )}
    </SafeAreaView>
  );
}