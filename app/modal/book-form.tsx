// modal/form buat nambah atau edit buku

import React, { useEffect, useState } from "react";
import { View, StyleSheet, Text, ActivityIndicator } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import BookForm from "@/components/books/BookForm";
import { getBooks, updateBook, createBook } from "@/features/books/book-service";
import { Book } from "@/features/books/book-type";

export default function BookFormModal() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [initial, setInitial] = useState<{ title: string; author: string; stock: number } | undefined>();
  const [loading, setLoading] = useState(!!id);

  useEffect(() => {
    async function run() {
      if (!id) return;
      setLoading(true);
      const books = await getBooks();
      const found = books.find(b => b.id === id);
      if (found) setInitial({ title: found.title, author: found.author, stock: found.stock });
      setLoading(false);
    }
    run();
  }, [id]);

  async function onSubmit(v: { title: string; author: string; stock: number }) {
    if (id) {
      await updateBook(id, v as Partial<Omit<Book, "id">>);
    } else {
      await createBook(v);
    }
    router.back();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{id ? "Edit Book" : "Add Book"}</Text>
      {loading ? <ActivityIndicator /> : <BookForm initial={initial} onSubmit={onSubmit} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#FFF" },
  title: { fontSize: 18, fontWeight: "900", marginBottom: 12, color: "#111827" },
});
