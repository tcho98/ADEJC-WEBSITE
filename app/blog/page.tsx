import NewsGrid from "@/components/NewsGrid";

// Page à ajuster ensemble : pour l'instant réutilise les mêmes articles
// d'exemple que la page d'accueil. À terme, prévoir de vrais articles
// (Supabase ou fichiers Markdown) avec leurs propres pages.

export default function BlogPage() {
  return (
    <main className="pt-12">
      <div className="max-w-[1240px] mx-auto px-8">
        <p className="eyebrow">Blog</p>
        <h1 className="text-3xl font-bold mb-2">Toutes nos actualités</h1>
      </div>
      <NewsGrid />
    </main>
  );
}
