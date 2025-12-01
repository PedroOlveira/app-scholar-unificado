import React from "react";
import { View, Button, Alert, Linking, SafeAreaView } from "react-native";

export default function Instagram() {
  const openInsta = async () => {
    const url = "https://www.instagram.com/fatec_jacarei";
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      Linking.openURL(url);
    } else {
      Alert.alert("Erro", "Não foi possível abrir o Instagram.");
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, justifyContent: "center", padding: 16 }}>
      <View>
        <Button title="Abrir Instagram Fatec Jacareí" onPress={openInsta} />
      </View>
    </SafeAreaView>
  );
}