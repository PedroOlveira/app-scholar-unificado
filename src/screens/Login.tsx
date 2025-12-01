import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useAuth } from "../contexts/AuthContext";

export default function Login() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const ok = await signIn(email, password);
    if (!ok) {
      Alert.alert("Erro", "Informe e-mail e senha para entrar.");
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.select({ ios: "padding", android: undefined })}
    >
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>App Scholar</Text>
        <Text style={styles.subtitle}>Acesse com seu e-mail institucional</Text>

        <View style={styles.form}>
          <Text style={styles.label}>E-mail</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="usuario@fatec.sp.gov.br"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Senha</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="******"
            secureTextEntry
          />

          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonLabel}>Entrar</Text>
          </TouchableOpacity>

          <View style={{ marginTop: 16 }}>
            <Text style={{ fontSize: 12, color: "#555" }}>
              Dica para teste: use um e-mail contendo
            </Text>
            <Text style={{ fontSize: 12, color: "#555" }}>
              - "admin" para perfil administrador
            </Text>
            <Text style={{ fontSize: 12, color: "#555" }}>
              - "prof" para perfil professor
            </Text>
            <Text style={{ fontSize: 12, color: "#555" }}>
              - qualquer outro para perfil aluno
            </Text>
          </View>
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: "center", backgroundColor: "#fff" },
  title: { fontSize: 26, fontWeight: "700", marginBottom: 4 },
  subtitle: { fontSize: 14, color: "#555", marginBottom: 20 },
  form: {},
  label: { fontSize: 14, marginBottom: 4 },
  input: {
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  button: {
    backgroundColor: "#1E90FF",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 8,
  },
  buttonLabel: { color: "#fff", fontWeight: "600", fontSize: 16 },
});
