import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  FlatList,
  View,
  Text,
  TextInput,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
} from "react-native";
import { RouteProp, useRoute, useNavigation } from "@react-navigation/native";
import { getDisciplinaAlunos, lancarNota } from "../services/api";
import { useAuth } from "../contexts/AuthContext";
import { DrawerParamList } from "../types/navigation";

type LaunchGradesRouteProp = RouteProp<DrawerParamList, "LaunchGrades">;

type AlunoNota = {
  id: number;
  nome: string;
  ra: string;
  nota?: number | null;
};

export default function LaunchGrades() {
  const route = useRoute<LaunchGradesRouteProp>();
  const navigation = useNavigation<any>();
  const { user } = useAuth();

  const { disciplinaId, disciplinaNome } = route.params;

  const [alunos, setAlunos] = useState<AlunoNota[]>([]);
  const [notasEditadas, setNotasEditadas] = useState<Record<number, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getDisciplinaAlunos(disciplinaId);
        setAlunos(data);

        const iniciais: Record<number, string> = {};
        data.forEach((a) => {
          if (a.nota !== null && a.nota !== undefined) {
            iniciais[a.id] = String(a.nota);
          }
        });
        setNotasEditadas(iniciais);
      } catch (e) {
        console.log("Erro ao carregar alunos da disciplina:", e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [disciplinaId]);

  const handleChangeNota = (alunoId: number, value: string) => {
    setNotasEditadas((prev) => ({
      ...prev,
      [alunoId]: value,
    }));
  };

  const handleSalvar = async () => {
    if (!user) return;

    try {
      setSaving(true);

      for (const aluno of alunos) {
        const raw = notasEditadas[aluno.id];
        if (raw === undefined || raw === "") continue;

        const valor = Number(String(raw).replace(",", "."));
        if (isNaN(valor) || valor < 0 || valor > 10) {
          Alert.alert(
            "Nota inválida",
            `Verifique a nota do aluno ${aluno.nome}. Deve ser entre 0 e 10.`
          );
          setSaving(false);
          return;
        }

        await lancarNota(aluno.id, disciplinaId, user.id, valor);
      }

      Alert.alert("Sucesso", "Notas lançadas/atualizadas com sucesso!", [
        {
          text: "OK",
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (e) {
      console.log("Erro ao salvar notas:", e);
      Alert.alert("Erro", "Ocorreu um erro ao salvar as notas.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Lançar notas</Text>
      <Text style={styles.subtitle}>{disciplinaNome}</Text>

      <FlatList
        data={alunos}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.ra}>RA: {item.ra}</Text>
            </View>

            <TextInput
              style={styles.inputNota}
              keyboardType="decimal-pad"
              maxLength={4}
              value={notasEditadas[item.id] ?? ""}
              onChangeText={(value) => handleChangeNota(item.id, value)}
              placeholder="0-10"
            />
          </View>
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 24 }}>
            Nenhum aluno encontrado.
          </Text>
        }
      />

      <TouchableOpacity
        style={[styles.button, saving && { opacity: 0.7 }]}
        disabled={saving}
        onPress={handleSalvar}
      >
        <Text style={styles.btnLabel}>{saving ? "Salvando..." : "Salvar notas"}</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" },
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "700" },
  subtitle: { fontSize: 14, marginBottom: 12, color: "#555" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  nome: { fontSize: 15, fontWeight: "600" },
  ra: { fontSize: 13, color: "#666" },
  inputNota: {
    width: 70,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#1E90FF",
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
    marginTop: 14,
  },
  btnLabel: { color: "#fff", fontWeight: "600", fontSize: 16 },
});
