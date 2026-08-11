"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { EventRow } from "@/lib/supabase";

export default function EventsAdminClient({
  initialEvents,
}: {
  initialEvents: EventRow[];
}) {
  const [events, setEvents] = useState<EventRow[]>(initialEvents);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleAdd(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      let image_url: string | null = null;

      if (file) {
        const formData = new FormData();
        formData.append("file", file);
        const uploadRes = await fetch("/api/events/upload", {
          method: "POST",
          body: formData,
        });
        if (!uploadRes.ok) throw new Error("Échec de l'envoi de l'image");
        const uploadData = await uploadRes.json();
        image_url = uploadData.url;
      }

      const res = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          location,
          event_date: eventDate,
          image_url,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Erreur lors de la création");
      }

      const { event } = await res.json();
      setEvents((prev) =>
        [...prev, event].sort(
          (a, b) => new Date(a.event_date).getTime() - new Date(b.event_date).getTime()
        )
      );
      setTitle("");
      setDescription("");
      setLocation("");
      setEventDate("");
      setFile(null);
    } catch (err: any) {
      setError(err.message || "Une erreur est survenue");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Supprimer cet événement ?")) return;
    const res = await fetch(`/api/events/${id}`, { method: "DELETE" });
    if (res.ok) {
      setEvents((prev) => prev.filter((ev) => ev.id !== id));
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
        <h2 className="font-display font-semibold text-lg">Ajouter un événement</h2>

        <div>
          <label className="block text-sm font-medium mb-1">Titre *</label>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-ink/20 rounded-lg px-4 py-2.5 bg-white"
            placeholder="Tournoi inter-quartiers ADEJC"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-ink/20 rounded-lg px-4 py-2.5 bg-white"
            rows={3}
            placeholder="Un dimanche de basket, de rencontres et de mentorat…"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Lieu</label>
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full border border-ink/20 rounded-lg px-4 py-2.5 bg-white"
              placeholder="Terrain de Bonabéri, Douala"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Date et heure *</label>
            <input
              required
              type="datetime-local"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="w-full border border-ink/20 rounded-lg px-4 py-2.5 bg-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Photo (optionnel)</label>
          <input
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
          {submitting ? "Publication…" : "Publier l'événement"}
        </button>
      </form>

      <h2 className="font-display font-semibold text-lg mb-4">
        Événements publiés ({events.length})
      </h2>
      <div className="space-y-3">
        {events.length === 0 && (
          <p className="text-ink-soft text-sm">Aucun événement pour le moment.</p>
        )}
        {events.map((ev) => (
          <div
            key={ev.id}
            className="flex items-center justify-between border border-ink/10 rounded-xl px-5 py-4"
          >
            <div>
              <p className="font-display font-semibold">{ev.title}</p>
              <p className="text-sm text-ink-soft">
                {new Date(ev.event_date).toLocaleString("fr-FR", {
                  dateStyle: "long",
                  timeStyle: "short",
                })}{" "}
                {ev.location && `— ${ev.location}`}
              </p>
            </div>
            <button
              onClick={() => handleDelete(ev.id)}
              className="text-sm font-semibold text-red-600 hover:underline"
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
