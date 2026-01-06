// Nampilin list member

import React from "react";
import { View, StyleSheet, FlatList, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import SearchBar from "@/components/common/SearchBar";
import EmptyState from "@/components/common/EmptyState";
import AppButton from "@/components/common/AppButton";
import MemberCard from "@/components/members/MemberCard";
import { confirm } from "@/components/common/ConfirmDialog";
import { useMembers } from "@/features/members/useMembers";

export default function MembersScreen() {
  const router = useRouter();
  const { members, query, setQuery, loading, removeMember } = useMembers();

  return (
    <View style={styles.container}>
      <SearchBar value={query} onChangeText={setQuery} placeholder="Cari nama / email / phone..." />
      <AppButton title="Tambah Member" onPress={() => router.push("/modal/member-form")} />

      {loading ? (
        <ActivityIndicator style={{ marginTop: 20 }} />
      ) : members.length === 0 ? (
        <View style={{ marginTop: 14 }}>
          <EmptyState title="Belum ada member" subtitle="Tambahkan member dulu ya." />
        </View>
      ) : (
        <FlatList
          style={{ marginTop: 14 }}
          data={members}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <MemberCard
              member={item}
              onEdit={() => router.push({ pathname: "/modal/member-form", params: { id: item.id } })}
              onDelete={() => confirm("Hapus member?", `Yakin hapus "${item.name}"?`, () => removeMember(item.id))}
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
