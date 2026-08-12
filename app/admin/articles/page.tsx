import { supabase, type ArticleRow } from "@/lib/supabase";
import ArticlesAdminClient from "@/components/ArticlesAdminClient";
import AdminNav from "@/components/AdminNav";

export const dynamic = "force-dynamic";

export default async function AdminArticlesPage() {
  const { data } = await supabase
    .from("articles")
    .select("*")
    .order("published_at", { ascending: false });

  const articles = (data ?? []) as ArticleRow[];

  return (
    <main className="max-w-[900px] mx-auto px-6 py-16">
      <AdminNav current="/admin/articles" />
      <h1 className="text-2xl font-bold mb-1">Gérer les articles</h1>
      <p className="text-ink-soft mb-10">
        Publiez ou supprimez les articles affichés sur le Blog et l&apos;accueil.
      </p>
      <ArticlesAdminClient initialArticles={articles} />
    </main>
  );
}