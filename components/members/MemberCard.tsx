import React from "react";
import { View, Text, StyleSheet } from "react-native";
import AppButton from "../common/AppButton";
import { Member } from "@/features/members/member-type";

export default function MemberCard({
  member,
  onEdit,
  onDelete,
}: {
  member: Member;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{member.name}</Text>
      {!!member.email && <Text style={styles.sub}>{member.email}</Text>}
      {!!member.phone && <Text style={styles.sub}>{member.phone}</Text>}

      <View style={styles.actions}>
        <AppButton title="Edit" variant="ghost" onPress={onEdit} style={{ flex: 1 }} />
        <AppButton title="Hapus" variant="danger" onPress={onDelete} style={{ flex: 1 }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 14, borderRadius: 16, backgroundColor: "white", borderWidth: 1, borderColor: "#E5E7EB", marginBottom: 12 },
  title: { fontSize: 16, fontWeight: "900", color: "#111827" },
  sub: { color: "#6B7280", marginTop: 4 },
  actions: { flexDirection: "row", gap: 10, marginTop: 12 },
});
