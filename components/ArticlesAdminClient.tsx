"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { ArticleRow } from "@/lib/supabase";

export default function ArticlesAdminClient({
  initialArticles,
}: {
  initialArticles: ArticleRow[];
}) {
  const [articles, setArticles] = useState<ArticleRow[]>(initialArticles);
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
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
        const uploadRes = await fetch("/api/articles/upload", {
          method: "POST",
          body: formData,
        });
        if (!uploadRes.ok) throw new Error("Échec de l'envoi de l'image");
        const uploadData = await uploadRes.json();
        image_url = uploadData.url;
      }

      const res = await fetch("/api/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, excerpt, content, image_url }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Erreur lors de la publication");
      }

      const { article } = await res.json();
      setArticles((prev) => [article, ...prev]);
      setTitle("");
      setExcerpt("");
      setContent("");
      setFile(null);
      (document.getElementById("article-file-input") as HTMLInputElement | null)?.value &&
        ((document.getElementById("article-file-input") as HTMLInputElement).value = "");
    } catch (err: any) {
      setError(err.message || "Une erreur est survenue");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Supprimer cet article ?")) return;
    const res = await fetch(`/api/articles/${id}`, { method: "DELETE" });
    if (res.ok) {
      setArticles((prev) => prev.filter((a) => a.id !== id));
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
        <h2 className="font-display font-semibold text-lg">Nouvel article</h2>

        <div>
          <label className="block text-sm font-medium mb-1">Titre *</label>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-ink/20 rounded-lg px-4 py-2.5 bg-white"
            placeholder="Comment le mentorat change une trajectoire"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Résumé (affiché dans les listes)</label>
          <textarea
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            className="w-full border border-ink/20 rounded-lg px-4 py-2.5 bg-white"
            rows={2}
            placeholder="Une ou deux phrases qui donnent envie de lire la suite."
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Contenu de l&apos;article</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full border border-ink/20 rounded-lg px-4 py-2.5 bg-white"
            rows={8}
            placeholder="Le texte complet. Séparez les paragraphes par une ligne vide."
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Photo de couverture</label>
          <input
            id="article-file-input"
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
          {submitting ? "Publication…" : "Publier l'article"}
        </button>
      </form>

      <h2 className="font-display font-semibold text-lg mb-4">
        Articles publiés ({articles.length})
      </h2>
      <div className="space-y-3">
        {articles.length === 0 && (
          <p className="text-ink-soft text-sm">Aucun article pour le moment.</p>
        )}
        {articles.map((a) => (
          <div
            key={a.id}
            className="flex items-center justify-between border border-ink/10 rounded-xl px-5 py-4 gap-4"
          >
            <div className="flex items-center gap-4 min-w-0">
              {a.image_url && (
                <div className="relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0">
                  <Image src={a.image_url} alt="" fill className="object-cover" />
                </div>
              )}
              <div className="min-w-0">
                <p className="font-display font-semibold truncate">{a.title}</p>
                <p className="text-sm text-ink-soft">
                  {new Date(a.published_at).toLocaleDateString("fr-FR", { dateStyle: "long" })}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 flex-shrink-0">
              <Link
                href={`/blog/${a.slug}`}
                target="_blank"
                className="text-sm font-semibold text-orange hover:underline"
              >
                Voir
              </Link>
              <button
                onClick={() => handleDelete(a.id)}
                className="text-sm font-semibold text-red-600 hover:underline"
              >
                Supprimer
              </button>
            </div>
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