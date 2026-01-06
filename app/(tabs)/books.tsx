// Untuk nampilin list buku

import React from "react";
import { View, StyleSheet, FlatList, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import SearchBar from "@/components/common/SearchBar";
import EmptyState from "@/components/common/EmptyState";
import AppButton from "@/components/common/AppButton";
import BookCard from "@/components/books/BookCard";
import { confirm } from "@/components/common/ConfirmDialog";
import { useBooks } from "@/features/books/useBooks";

export default function BooksScreen() {
  const router = useRouter();
  const { books, query, setQuery, loading, removeBook } = useBooks();

  return (
    <View style={styles.container}>
      <SearchBar value={query} onChangeText={setQuery} placeholder="Cari judul / author..." />
      <AppButton title="Tambah Buku" onPress={() => router.push("/modal/book-form")} />

      {loading ? (
        <ActivityIndicator style={{ marginTop: 20 }} />
      ) : books.length === 0 ? (
        <View style={{ marginTop: 14 }}>
          <EmptyState title="Belum ada buku" subtitle="Tambahkan buku dulu ya." />
        </View>
      ) : (
        <FlatList
          style={{ marginTop: 14 }}
          data={books}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <BookCard
              book={item}
              onEdit={() => router.push({ pathname: "/modal/book-form", params: { id: item.id } })}
              onDelete={() =>
                confirm("Hapus buku?", `Yakin hapus "${item.title}"?`, () => removeBook(item.id))
              }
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
