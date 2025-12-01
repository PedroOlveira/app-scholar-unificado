import React, { useEffect, useState } from "react";
import { SafeAreaView, Text, StyleSheet, FlatList, View, ActivityIndicator } from "react-native";
import { useAuth } from "../contexts/AuthContext";
import { getBoletim } from "../services/api";

type BoletimItem = {
  disciplina: string;
  nota: number | null;
  media: number | null;
  status: string;
};

const boletimMock: BoletimItem[] = [
  { disciplina: "Matemática", nota: 8.5, media: 7.0, status: "Aprovado" },
  { disciplina: "Lógica", nota: 9.0, media: 8.0, status: "Aprovado" },
];

export default function Bulletin() {
  const { user } = useAuth();
  const [items, setItems] = useState<BoletimItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        if (!user) {
          setItems(boletimMock);
          return;
        }
        const data = await getBoletim(user.id);
        if (Array.isArray(data) && data.length > 0) {
          setItems(data);
        } else {
          setItems(boletimMock);
        }
      } catch (e) {
        console.log("Erro ao carregar boletim:", e);
        setItems(boletimMock);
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
      <Text style={styles.title}>Boletim</Text>
      <FlatList
        data={items}
        keyExtractor={(_, index) => String(index)}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.disciplina}>{item.disciplina}</Text>
            <Text style={styles.info}>
              Nota: {item.nota ?? "-"} | Média: {item.media ?? "-"} | {item.status}
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 16 }}>Nenhum registro encontrado.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" },
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
  item: { paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: "#eee" },
  disciplina: { fontSize: 16, fontWeight: "600" },
  info: { fontSize: 13, color: "#555" },
});
