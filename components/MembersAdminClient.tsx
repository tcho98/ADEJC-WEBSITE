"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { MemberRow } from "@/lib/supabase";

export default function MembersAdminClient({
  initialMembers,
}: {
  initialMembers: MemberRow[];
}) {
  const [members, setMembers] = useState<MemberRow[]>(initialMembers);
  const router = useRouter();

  async function handleDelete(id: string) {
    if (!confirm("Supprimer cette inscription ?")) return;
    const res = await fetch(`/api/members/${id}`, { method: "DELETE" });
    if (res.ok) {
      setMembers((prev) => prev.filter((m) => m.id !== id));
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  function exportCsv() {
    const header = "Nom,Email,Téléphone,Message,Date d'inscription\n";
    const rows = members
      .map((m) => {
        const cells = [
          m.name,
          m.email,
          m.phone,
          m.message.replace(/\n/g, " "),
          new Date(m.created_at).toLocaleDateString("fr-FR"),
        ];
        return cells.map((c) => `"${(c || "").replace(/"/g, '""')}"`).join(",");
      })
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "membres-adejc.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <p className="font-display font-semibold text-lg">
          {members.length} membre{members.length > 1 ? "s" : ""} inscrit
          {members.length > 1 ? "s" : ""}
        </p>
        {members.length > 0 && (
          <button
            onClick={exportCsv}
            className="text-sm font-semibold text-blue hover:underline"
          >
            Exporter en CSV ↓
          </button>
        )}
      </div>

      <div className="space-y-3">
        {members.length === 0 && (
          <p className="text-ink-soft text-sm">
            Personne ne s&apos;est encore inscrit via le formulaire "Nous rejoindre".
          </p>
        )}
        {members.map((m) => (
          <div
            key={m.id}
            className="border border-ink/10 rounded-xl px-5 py-4 flex items-start justify-between gap-4"
          >
            <div className="min-w-0">
              <p className="font-display font-semibold">{m.name}</p>
              <p className="text-sm text-ink-soft">{m.email}</p>
              {m.phone && <p className="text-sm text-ink-soft">{m.phone}</p>}
              {m.message && (
                <p className="text-sm text-ink-soft mt-2 italic">"{m.message}"</p>
              )}
              <p className="text-xs text-ink-soft/60 mt-2 font-mono">
                Inscrit le{" "}
                {new Date(m.created_at).toLocaleDateString("fr-FR", {
                  dateStyle: "long",
                })}
              </p>
            </div>
            <button
              onClick={() => handleDelete(m.id)}
              className="text-sm font-semibold text-red-600 hover:underline flex-shrink-0"
            >
              Supprimer
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={handleLogout}
        className="mt-12 text-sm font-semibold text-ink-soft hover:text-orange"
      >
        Se déconnecter
      </button>
    </div>
  );
}