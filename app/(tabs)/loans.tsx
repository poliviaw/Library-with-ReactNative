// Nampilin list pinjaman

import React from "react";
import { View, StyleSheet, FlatList, ActivityIndicator, Alert } from "react-native";
import { useRouter } from "expo-router";
import EmptyState from "@/components/common/EmptyState";
import AppButton from "@/components/common/AppButton";
import LoanCard from "@/components/loans/LoanCard";
import { useLoans } from "@/features/loans/useLoans";

export default function LoansScreen() {
  const router = useRouter();
  const { borrowed, returned, loading, getBookName, getMemberName, returnLoan } = useLoans();

  async function handleReturn(id: string) {
    const res = await returnLoan(id);
    if (!res.ok) Alert.alert("Gagal", res.message ?? "Terjadi error.");
  }

  return (
    <View style={styles.container}>
      <AppButton title="Pinjam Buku" onPress={() => router.push("/modal/loan-form")} />

      {loading ? (
        <ActivityIndicator style={{ marginTop: 20 }} />
      ) : borrowed.length === 0 && returned.length === 0 ? (
        <View style={{ marginTop: 14 }}>
          <EmptyState title="Belum ada peminjaman" subtitle="Coba lakukan peminjaman buku." />
        </View>
      ) : (
        <FlatList
          style={{ marginTop: 14 }}
          data={[...borrowed, ...returned]}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <LoanCard
              loan={item}
              bookName={getBookName(item.bookId)}
              memberName={getMemberName(item.memberId)}
              onReturn={() => handleReturn(item.id)}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#FFF" },
});
