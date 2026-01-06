import React from "react";
import { TextInput, View, StyleSheet } from "react-native";

export default function SearchBar({
  value,
  onChangeText,
  placeholder = "Cari...",
}: {
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
}) {
  return (
    <View style={styles.wrap}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        style={styles.input}
        autoCapitalize="none"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 12 },
  input: {
    backgroundColor: "#F2F4F7",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
});
