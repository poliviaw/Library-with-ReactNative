import React, { useMemo, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import AppButton from "../common/AppButton";
import { Book } from "@/features/books/book-type";
import { Member } from "@/features/members/member-type";

export default function LoanForm({
  books,
  members,
  onSubmit,
}: {
  books: Book[];
  members: Member[];
  onSubmit: (v: { bookId: string; memberId: string }) => void;
}) {
  const availableBooks = useMemo(() => books.filter(b => b.stock > 0), [books]);
  const [bookId, setBookId] = useState<string>(availableBooks[0]?.id ?? "");
  const [memberId, setMemberId] = useState<string>(members[0]?.id ?? "");
  const [error, setError] = useState<string | null>(null);

  function submit() {
    if (!bookId) return setError("Pilih buku yang tersedia.");
    if (!memberId) return setError("Pilih member.");
    setError(null);
    onSubmit({ bookId, memberId });
  }

  return (
    <View style={{ gap: 10 }}>
      <Text style={styles.label}>Buku (yang stoknya kurang dari 0)</Text>
      <View style={styles.pickerBox}>
        {availableBooks.length === 0 ? (
          <Text style={{ color: "#6B7280" }}>Tidak ada buku tersedia.</Text>
        ) : (
          availableBooks.map(b => (
            <Text
              key={b.id}
              onPress={() => setBookId(b.id)}
              style={[styles.option, bookId === b.id && styles.optionActive]}
            >
              {b.title} (stok: {b.stock})
            </Text>
          ))
        )}
      </View>

      <Text style={styles.label}>Member</Text>
      <View style={styles.pickerBox}>
        {members.length === 0 ? (
          <Text style={{ color: "#6B7280" }}>Belum ada member.</Text>
        ) : (
          members.map(m => (
            <Text
              key={m.id}
              onPress={() => setMemberId(m.id)}
              style={[styles.option, memberId === m.id && styles.optionActive]}
            >
              {m.name}
            </Text>
          ))
        )}
      </View>

      {!!error && <Text style={styles.error}>{error}</Text>}

      <AppButton
        title="Pinjam"
        onPress={submit}
        disabled={availableBooks.length === 0 || members.length === 0}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  label: { fontWeight: "800", color: "#111827" },
  pickerBox: { backgroundColor: "#F2F4F7", borderRadius: 12, padding: 10, gap: 6 },
  option: { paddingVertical: 8, paddingHorizontal: 10, borderRadius: 10, backgroundColor: "white" },
  optionActive: { borderWidth: 2, borderColor: "#1364FF" },
  error: { color: "#E5484D", fontWeight: "700" },
});
