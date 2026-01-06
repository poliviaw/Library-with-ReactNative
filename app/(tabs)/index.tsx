import React from "react";
import { View, Text, StyleSheet } from "react-native";
import AppButton from "@/components/common/AppButton";
import { useRouter } from "expo-router";

export default function HomeScreen() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Library App</Text>
      <Text style={styles.sub}>Sistem perpustakaan sederhana (Expo + RN)</Text>

      <View style={{ gap: 10, marginTop: 18 }}>
        <AppButton title="Tambah Buku" onPress={() => router.push("/modal/book-form")} />
        <AppButton title="Tambah Member" onPress={() => router.push("/modal/member-form")} variant="ghost" />
        <AppButton title="Pinjam Buku" onPress={() => router.push("/modal/loan-form")} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#FFF" },
  title: { fontSize: 22, fontWeight: "900", color: "#111827" },
  sub: { marginTop: 6, color: "#6B7280" },
});
