import { STORAGE_KEYS } from "@/storage/keys";
import { loadJSON, saveJSON } from "@/storage/asyncStorage";
import { Member } from "./member-type";

const seedMembers: Member[] = [
  { id: "M-1", name: "Nur Mufidah", email: "nur@example.com", phone: "0812xxxx", createdAt: Date.now() - 30000 },
];

export async function getMembers(): Promise<Member[]> {
  return loadJSON<Member[]>(STORAGE_KEYS.MEMBERS, seedMembers);
}

export async function saveMembers(members: Member[]): Promise<void> {
  await saveJSON(STORAGE_KEYS.MEMBERS, members);
}

export async function createMember(input: Omit<Member, "id" | "createdAt">): Promise<Member> {
  const members = await getMembers();
  const newMember: Member = {
    id: `M-${Date.now()}`,
    createdAt: Date.now(),
    ...input,
  };
  const next = [newMember, ...members];
  await saveMembers(next);
  return newMember;
}

export async function updateMember(id: string, patch: Partial<Omit<Member, "id">>): Promise<Member | null> {
  const members = await getMembers();
  const idx = members.findIndex(m => m.id === id);
  if (idx === -1) return null;
  const updated: Member = { ...members[idx], ...patch };
  members[idx] = updated;
  await saveMembers(members);
  return updated;
}

export async function deleteMember(id: string): Promise<void> {
  const members = await getMembers();
  const next = members.filter(m => m.id !== id);
  await saveMembers(next);
}
