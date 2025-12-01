import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  FlatList,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { useAuth } from "../contexts/AuthContext";
import { getProfessorDisciplines } from "../services/api";

type Disciplina = {
  id: number;
  nome: string;
  codigo: string;
  semestre: string;
};

export default function TeacherDisciplines({ navigation }: any) {
  const { user } = useAuth();
  const [disciplinas, setDisciplinas] = useState<Disciplina[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        if (!user) return;
        const data = await getProfessorDisciplines(user.id);
        setDisciplinas(data);
      } catch (e) {
        console.log("Erro ao carregar disciplinas do professor:", e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Minhas Disciplinas</Text>

      <FlatList
        data={disciplinas}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate("LaunchGrades", {
                disciplinaId: item.id,
                disciplinaNome: item.nome,
              })
            }
          >
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.info}>
              Código: {item.codigo} · Semestre: {item.semestre}
            </Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 24 }}>
            Nenhuma disciplina encontrada.
          </Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" },
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
  card: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 8,
  },
  nome: { fontSize: 16, fontWeight: "600" },
  info: { fontSize: 13, color: "#555", marginTop: 4 },
});
