"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import type { MentorRow } from "@/lib/supabase";

export default function MentorsAdminClient({
  initialMentors,
}: {
  initialMentors: MentorRow[];
}) {
  const [mentors, setMentors] = useState<MentorRow[]>(initialMentors);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [bio, setBio] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleAdd(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      let photo_url: string | null = null;

      if (file) {
        const formData = new FormData();
        formData.append("file", file);
        const uploadRes = await fetch("/api/mentors/upload", {
          method: "POST",
          body: formData,
        });
        if (!uploadRes.ok) throw new Error("Échec de l'envoi de la photo");
        const uploadData = await uploadRes.json();
        photo_url = uploadData.url;
      }

      const res = await fetch("/api/mentors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, role, bio, photo_url }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Erreur lors de l'ajout");
      }

      const { mentor } = await res.json();
      setMentors((prev) => [...prev, mentor]);
      setName("");
      setRole("");
      setBio("");
      setFile(null);
      (document.getElementById("mentor-file-input") as HTMLInputElement | null)?.value &&
        ((document.getElementById("mentor-file-input") as HTMLInputElement).value = "");
    } catch (err: any) {
      setError(err.message || "Une erreur est survenue");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Supprimer ce mentor ?")) return;
    const res = await fetch(`/api/mentors/${id}`, { method: "DELETE" });
    if (res.ok) {
      setMentors((prev) => prev.filter((m) => m.id !== id));
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div>
      <form
        onSubmit={handleAdd}
        className="bg-offwhite border border-ink/10 rounded-2xl p-6 mb-12 grid gap-4"
      >
        <h2 className="font-display font-semibold text-lg">Ajouter un mentor</h2>

        <div>
          <label className="block text-sm font-medium mb-1">Nom *</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-ink/20 rounded-lg px-4 py-2.5 bg-white"
            placeholder="Nom complet"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Rôle</label>
          <input
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full border border-ink/20 rounded-lg px-4 py-2.5 bg-white"
            placeholder="Mentor — Éducation / Coach basket / ..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Courte présentation</label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full border border-ink/20 rounded-lg px-4 py-2.5 bg-white"
            rows={3}
            placeholder="Accompagne un groupe de jeunes collégiens…"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Photo</label>
          <input
            id="mentor-file-input"
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="w-full text-sm"
          />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="btn btn-orange justify-center disabled:opacity-60"
        >
          {submitting ? "Envoi…" : "Ajouter le mentor"}
        </button>
      </form>

      <h2 className="font-display font-semibold text-lg mb-4">
        Mentors publiés ({mentors.length})
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
        {mentors.length === 0 && (
          <p className="text-ink-soft text-sm col-span-full">Aucun mentor pour le moment.</p>
        )}
        {mentors.map((m) => (
          <div key={m.id} className="relative group">
            <div className="relative aspect-square rounded-xl overflow-hidden border border-ink/10 mb-2 bg-ink/5">
              {m.photo_url && (
                <Image src={m.photo_url} alt={m.name} fill className="object-cover" />
              )}
            </div>
            <p className="font-display font-semibold text-sm">{m.name}</p>
            {m.role && <p className="text-xs text-ink-soft">{m.role}</p>}
            <button
              onClick={() => handleDelete(m.id)}
              className="absolute top-2 right-2 bg-white/90 text-red-600 text-xs font-semibold px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition"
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