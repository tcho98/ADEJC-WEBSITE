"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    setLoading(false);

    if (res.ok) {
      router.push("/admin/events");
      router.refresh();
    } else {
      setError("Mot de passe incorrect. Réessayez.");
    }
  }

  return (
    <main className="min-h-[70vh] flex items-center justify-center px-6 bg-offwhite">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-white border border-ink/10 rounded-2xl p-8 shadow-sm"
      >
        <h1 className="text-xl font-bold mb-2">Espace équipe ADEJC</h1>
        <p className="text-sm text-ink-soft mb-6">
          Entrez le mot de passe pour gérer les événements du site.
        </p>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Mot de passe"
          autoFocus
          className="w-full border border-ink/20 rounded-lg px-4 py-3 mb-3 outline-none focus:border-orange"
        />
        {error && <p className="text-sm text-red-600 mb-3">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="btn btn-orange w-full justify-center disabled:opacity-60"
        >
          {loading ? "Connexion…" : "Se connecter"}
        </button>
      </form>
    </main>
  );
}
