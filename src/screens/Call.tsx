import React from "react";
import { View, Button, Alert, Linking, SafeAreaView } from "react-native";

export default function Call() {
  const callNumber = async () => {
    const phone = "12991088636";
    const url = `tel:${phone}`;
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      Linking.openURL(url);
    } else {
      Alert.alert("Erro", "Este dispositivo não suporta chamadas.");
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, justifyContent: "center", padding: 16 }}>
      <View>
        <Button title="Ligar" onPress={callNumber} />
      </View>
    </SafeAreaView>
  );
}