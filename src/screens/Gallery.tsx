import React, { useState } from "react";
import { View, Button, Image, SafeAreaView } from "react-native";
import * as ImagePicker from "expo-image-picker";

export default function Gallery() {
  const [imageUri, setImageUri] = useState<string | null>(null);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Button title="Escolher imagem" onPress={pickImage} />
      {imageUri && (
        <View style={{ marginTop: 16 }}>
          <Image source={{ uri: imageUri }} style={{ width: 200, height: 200 }} />
        </View>
      )}
    </SafeAreaView>
  );
}