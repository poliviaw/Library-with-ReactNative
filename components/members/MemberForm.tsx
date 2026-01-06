import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import AppButton from "../common/AppButton";

export default function MemberForm({
  initial,
  onSubmit,
}: {
  initial?: { name: string; email?: string; phone?: string };
  onSubmit: (v: { name: string; email?: string; phone?: string }) => void;
}) {
  const [name, setName] = useState(initial?.name ?? "");
  const [email, setEmail] = useState(initial?.email ?? "");
  const [phone, setPhone] = useState(initial?.phone ?? "");
  const [error, setError] = useState<string | null>(null);

  function submit() {
    const n = name.trim();
    if (!n) return setError("Nama wajib diisi.");
    setError(null);
    onSubmit({ name: n, email: email.trim() || undefined, phone: phone.trim() || undefined });
  }

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>Nama</Text>
      <TextInput value={name} onChangeText={setName} style={styles.input} placeholder="Nama member" />

      <Text style={styles.label}>Email (opsional)</Text>
      <TextInput value={email} onChangeText={setEmail} style={styles.input} autoCapitalize="none" />

      <Text style={styles.label}>Phone (opsional)</Text>
      <TextInput value={phone} onChangeText={setPhone} style={styles.input} keyboardType="phone-pad" />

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
