import React, { useState } from "react";
import {
  SafeAreaView,
  TextInput,
  FlatList,
  Text,
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

export default function NamesList() {
  const [name, setName] = useState("");
  const [list, setList] = useState<string[]>([]);

  const handleAdd = () => {
    if (!name.trim()) return;
    setList((prev) => [...prev, name.trim()]);
    setName("");
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.select({ ios: "padding", android: undefined })}
    >
      <SafeAreaView style={styles.container}>
        <TextInput
          style={styles.input}
          placeholder="Digite um nome e pressione Enter"
          value={name}
          onChangeText={setName}
          onSubmitEditing={handleAdd}
          returnKeyType="done"
        />

        <FlatList
          data={list}
          keyExtractor={(_, index) => String(index)}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text>{item}</Text>
            </View>
          )}
          ListEmptyComponent={
            <Text style={{ textAlign: "center", marginTop: 16 }}>
              Nenhum nome na lista ainda.
            </Text>
          }
        />
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  item: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
});
