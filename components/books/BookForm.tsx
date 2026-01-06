import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import AppButton from "../common/AppButton";

export default function BookForm({
  initial,
  onSubmit,
}: {
  initial?: { title: string; author: string; stock: number };
  onSubmit: (v: { title: string; author: string; stock: number }) => void;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [author, setAuthor] = useState(initial?.author ?? "");
  const [stock, setStock] = useState(String(initial?.stock ?? 1));
  const [error, setError] = useState<string | null>(null);

  function submit() {
    const t = title.trim();
    const a = author.trim();
    const s = Number(stock);
    if (!t) return setError("Judul wajib diisi.");
    if (!a) return setError("Author wajib diisi.");
    if (!Number.isFinite(s) || s < 0) return setError("Stok harus angka >= 0.");
    setError(null);
    onSubmit({ title: t, author: a, stock: s });
  }

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>Judul</Text>
      <TextInput value={title} onChangeText={setTitle} style={styles.input} placeholder="Contoh: Clean Code" />

      <Text style={styles.label}>Author</Text>
      <TextInput value={author} onChangeText={setAuthor} style={styles.input} placeholder="Contoh: Robert C. Martin" />

      <Text style={styles.label}>Stok</Text>
      <TextInput value={stock} onChangeText={setStock} style={styles.input} keyboardType="numeric" />

      {!!error && <Text style={styles.error}>{error}</Text>}

      <AppButton title="Simpan" onPress={submit} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 10 },
  label: { fontWeight: "800", color: "#111827" },
  input: { backgroundColor: "#F2F4F7", borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10 },
  error: { color: "#E5484D", fontWeight: "700" },
});
