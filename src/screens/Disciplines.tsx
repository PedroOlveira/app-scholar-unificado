import React from "react";
import { SafeAreaView, Text, StyleSheet, FlatList, View } from "react-native";

const data = [
  { id: "1", label: "Disciplina 1" },
  { id: "2", label: "Disciplina 2" }
];

export default function Disciplines() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Disciplinas</Text>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>{item.label}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
  item: { paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: "#eee" }
});