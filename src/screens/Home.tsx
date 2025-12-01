import React from "react";
import { SafeAreaView, Text, TouchableOpacity, StyleSheet, View } from "react-native";
import { useAuth } from "../contexts/AuthContext";

export default function Home({ navigation }: any) {
  const { user, signOut } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Olá, {user?.name}</Text>
      <Text style={styles.subtitle}>Perfil: {user?.role}</Text>

      <View style={styles.buttons}>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("Bulletin")}>
          <Text style={styles.btnLabel}>Ver Boletim</Text>
        </TouchableOpacity>

        {(user?.role === "admin" || user?.role === "professor") && (
          <>
            <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("Students")}>
              <Text style={styles.btnLabel}>Alunos</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("Disciplines")}>
              <Text style={styles.btnLabel}>Disciplinas</Text>
            </TouchableOpacity>
          </>
        )}

        {user?.role === "admin" && (
          <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("Professors")}>
            <Text style={styles.btnLabel}>Professores</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity style={[styles.btn, styles.logout]} onPress={signOut}>
          <Text style={styles.btnLabel}>Sair</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: "center", backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 4 },
  subtitle: { fontSize: 16, marginBottom: 20 },
  buttons: { gap: 8 },
  btn: {
    backgroundColor: "#1E90FF",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 8
  },
  logout: { backgroundColor: "#e74c3c" },
  btnLabel: { color: "#fff", fontWeight: "600" }
});