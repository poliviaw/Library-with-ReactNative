import { useEffect, useMemo, useState } from "react";
import { Member } from "./member-type";
import * as memberService from "./member-service";

export function useMembers() {
  const [members, setMembers] = useState<Member[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  async function refresh() {
    setLoading(true);
    const data = await memberService.getMembers();
    setMembers(data);
    setLoading(false);
  }

  useEffect(() => { refresh(); }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return members;
    return members.filter(m =>
      m.name.toLowerCase().includes(q) ||
      (m.email ?? "").toLowerCase().includes(q) ||
      (m.phone ?? "").toLowerCase().includes(q)
    );
  }, [members, query]);

  async function addMember(name: string, email?: string, phone?: string) {
    await memberService.createMember({ name, email, phone });
    await refresh();
  }

  async function editMember(id: string, patch: Partial<Omit<Member, "id">>) {
    await memberService.updateMember(id, patch);
    await refresh();
  }

  async function removeMember(id: string) {
    await memberService.deleteMember(id);
    await refresh();
  }

  return { members: filtered, rawMembers: members, query, setQuery, loading, refresh, addMember, editMember, removeMember };
}
