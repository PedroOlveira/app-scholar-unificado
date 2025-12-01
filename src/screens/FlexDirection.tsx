import React from "react";
import { Text, View, SafeAreaView } from "react-native";
import useOrientation from "../hooks/useOrientation";
import portrait from "../styles/portrait";
import landscape from "../styles/landscape";

export default function FlexDirection() {
  const mode = useOrientation();
  const styles = mode === "portrait" ? portrait : landscape;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.top}>
        <Text>Top</Text>
      </View>
      <View style={styles.middle}>
        <Text>Middle</Text>
      </View>
      <View style={styles.bottom}>
        <Text>Bottom</Text>
      </View>
    </SafeAreaView>
  );
}