// modal/form buat nambah daftar peminjaman

import React from "react";
import { View, StyleSheet, Text, Alert } from "react-native";
import { useRouter } from "expo-router";
import LoanForm from "@/components/loans/LoanForm";
import { useLoans } from "@/features/loans/useLoans";

export default function LoanFormModal() {
  const router = useRouter();
  const { books, members, borrow } = useLoans();

  async function onSubmit(v: { bookId: string; memberId: string }) {
    const res = await borrow(v.bookId, v.memberId);
    if (!res.ok) {
      Alert.alert("Gagal", res.message ?? "Terjadi error.");
      return;
    }
    router.back();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pinjam Buku</Text>
      <LoanForm books={books} members={members} onSubmit={onSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#FFF" },
  title: { fontSize: 18, fontWeight: "900", marginBottom: 12, color: "#111827" },
});
