import React from "react";
import { Text, StyleSheet, View } from "react-native";

export default function BookStock({ stock }: { stock: number }) {
  const isOut = stock <= 0;
  return (
    <View style={[styles.badge, isOut ? styles.out : styles.ok]}>
      <Text style={styles.text}>{isOut ? "Habis" : `Stok: ${stock}`}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999 },
  ok: { backgroundColor: "#E6F4EA" },
  out: { backgroundColor: "#FDECEC" },
  text: { fontWeight: "700", color: "#111827", fontSize: 12 },
});
