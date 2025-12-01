import React from "react";
import { View, Button, Alert, Linking, SafeAreaView } from "react-native";

export default function Youtube() {
  const openYoutube = async () => {
    const url = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      Linking.openURL(url);
    } else {
      Alert.alert("Erro", "Não foi possível abrir o YouTube.");
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, justifyContent: "center", padding: 16 }}>
      <View>
        <Button title="Abrir vídeo no YouTube" onPress={openYoutube} />
      </View>
    </SafeAreaView>
  );
}