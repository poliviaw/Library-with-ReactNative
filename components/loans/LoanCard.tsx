import React from "react";
import { View, Text, StyleSheet } from "react-native";
import AppButton from "../common/AppButton";
import { Loan } from "@/features/loans/loan-type";

function fmt(ts?: number) {
  if (!ts) return "-";
  return new Date(ts).toLocaleDateString();
}

export default function LoanCard({
  loan,
  bookName,
  memberName,
  onReturn,
}: {
  loan: Loan;
  bookName: string;
  memberName: string;
  onReturn: () => void;
}) {
  const isBorrowed = loan.status === "BORROWED";

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{bookName}</Text>
      <Text style={styles.sub}>Dipinjam oleh: {memberName}</Text>
      <Text style={styles.sub}>Tanggal pinjam: {fmt(loan.loanDate)}</Text>
      <Text style={styles.sub}>Tanggal kembali: {fmt(loan.returnDate)}</Text>

      {isBorrowed ? (
        <View style={{ marginTop: 12 }}>
          <AppButton title="Kembalikan" onPress={onReturn} />
        </View>
      ) : (
        <Text style={styles.badge}>Returned</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 14, borderRadius: 16, backgroundColor: "white", borderWidth: 1, borderColor: "#E5E7EB", marginBottom: 12 },
  title: { fontSize: 16, fontWeight: "900", color: "#111827" },
  sub: { color: "#6B7280", marginTop: 4 },
  badge: { marginTop: 12, fontWeight: "800", color: "#16A34A" },
});
