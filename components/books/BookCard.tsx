import React from "react";
import { View, Text, StyleSheet } from "react-native";
import AppButton from "../common/AppButton";
import BookStock from "./BookStock";
import { Book } from "@/features/books/book-type";

export default function BookCard({
  book,
  onEdit,
  onDelete,
}: {
  book: Book;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{book.title}</Text>
          <Text style={styles.sub}>{book.author}</Text>
        </View>
        <BookStock stock={book.stock} />
      </View>

      <View style={styles.actions}>
        <AppButton title="Edit" variant="ghost" onPress={onEdit} style={{ flex: 1 }} />
        <AppButton title="Hapus" variant="danger" onPress={onDelete} style={{ flex: 1 }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 14, borderRadius: 16, backgroundColor: "white", borderWidth: 1, borderColor: "#E5E7EB", marginBottom: 12 },
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  title: { fontSize: 16, fontWeight: "900", color: "#111827" },
  sub: { color: "#6B7280", marginTop: 4 },
  actions: { flexDirection: "row", gap: 10, marginTop: 12 },
});
