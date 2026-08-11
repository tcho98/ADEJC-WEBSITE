"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import type { GalleryPhotoRow } from "@/lib/supabase";

export default function GalleryAdminClient({
  initialPhotos,
}: {
  initialPhotos: GalleryPhotoRow[];
}) {
  const [photos, setPhotos] = useState<GalleryPhotoRow[]>(initialPhotos);
  const [caption, setCaption] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleAdd(e: FormEvent) {
    e.preventDefault();
    if (!file) {
      setError("Choisissez une photo à envoyer.");
      return;
    }
    setSubmitting(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);
      const uploadRes = await fetch("/api/gallery/upload", {
        method: "POST",
        body: formData,
      });
      if (!uploadRes.ok) throw new Error("Échec de l'envoi de l'image");
      const uploadData = await uploadRes.json();

      const res = await fetch("/api/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image_url: uploadData.url, caption }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Erreur lors de l'ajout");
      }

      const { photo } = await res.json();
      setPhotos((prev) => [photo, ...prev]);
      setCaption("");
      setFile(null);
      (document.getElementById("gallery-file-input") as HTMLInputElement | null)?.value &&
        ((document.getElementById("gallery-file-input") as HTMLInputElement).value = "");
    } catch (err: any) {
      setError(err.message || "Une erreur est survenue");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Supprimer cette photo ?")) return;
    const res = await fetch(`/api/gallery/${id}`, { method: "DELETE" });
    if (res.ok) {
      setPhotos((prev) => prev.filter((p) => p.id !== id));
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
        <h2 className="font-display font-semibold text-lg">Ajouter une photo</h2>

        <div>
          <label className="block text-sm font-medium mb-1">Photo *</label>
          <input
            id="gallery-file-input"
            required
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="w-full text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Légende (optionnel)</label>
          <input
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            className="w-full border border-ink/20 rounded-lg px-4 py-2.5 bg-white"
            placeholder="Tournoi inter-quartiers, mai 2026"
          />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="btn btn-orange justify-center disabled:opacity-60"
        >
          {submitting ? "Envoi…" : "Ajouter à la galerie"}
        </button>
      </form>

      <h2 className="font-display font-semibold text-lg mb-4">
        Photos publiées ({photos.length})
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {photos.length === 0 && (
          <p className="text-ink-soft text-sm col-span-full">Aucune photo pour le moment.</p>
        )}
        {photos.map((p) => (
          <div key={p.id} className="relative group">
            <div className="relative aspect-square rounded-xl overflow-hidden border border-ink/10">
              <Image src={p.image_url} alt={p.caption || ""} fill className="object-cover" />
            </div>
            {p.caption && <p className="text-xs text-ink-soft mt-1 truncate">{p.caption}</p>}
            <button
              onClick={() => handleDelete(p.id)}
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