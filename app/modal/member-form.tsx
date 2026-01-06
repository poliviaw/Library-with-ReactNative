// modal/form buat nambah atau edit member

import React, { useEffect, useState } from "react";
import { View, StyleSheet, Text, ActivityIndicator } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import MemberForm from "@/components/members/MemberForm";
import { getMembers, updateMember, createMember } from "@/features/members/member-service";
import { Member } from "@/features/members/member-type";

export default function MemberFormModal() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [initial, setInitial] = useState<{ name: string; email?: string; phone?: string } | undefined>();
  const [loading, setLoading] = useState(!!id);

  useEffect(() => {
    async function run() {
      if (!id) return;
      setLoading(true);
      const members = await getMembers();
      const found = members.find(m => m.id === id);
      if (found) setInitial({ name: found.name, email: found.email, phone: found.phone });
      setLoading(false);
    }
    run();
  }, [id]);

  async function onSubmit(v: { name: string; email?: string; phone?: string }) {
    if (id) {
      await updateMember(id, v as Partial<Omit<Member, "id">>);
    } else {
      await createMember(v);
    }
    router.back();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{id ? "Edit Member" : "Add Member"}</Text>
      {loading ? <ActivityIndicator /> : <MemberForm initial={initial} onSubmit={onSubmit} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#FFF" },
  title: { fontSize: 18, fontWeight: "900", marginBottom: 12, color: "#111827" },
});
