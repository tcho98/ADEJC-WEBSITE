import Image from "next/image";
import Link from "next/link";
import { supabase, type ArticleRow } from "@/lib/supabase";

// limit=3 sur l'accueil (aperçu), pas de limite sur la page /blog (tout afficher)
export default async function NewsGrid({ limit }: { limit?: number } = {}) {
  let query = supabase.from("articles").select("*").order("published_at", { ascending: false });
  if (limit) query = query.limit(limit);
  const { data } = await query;
  const articles = (data ?? []) as ArticleRow[];

  if (articles.length === 0) {
    return (
      <section id="actualites" className="py-24">
        <div className="max-w-[1240px] mx-auto px-8">
          <h2 className="text-3xl font-bold mb-6">Toutes les actualités</h2>
          <p className="text-ink-soft">
            Les premiers articles arrivent bientôt — revenez après notre prochain événement.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="actualites" className="py-24">
      <div className="max-w-[1240px] mx-auto px-8">
        <h2 className="text-3xl font-bold mb-11">Toutes les actualités</h2>
        <div className="flex flex-wrap -mx-4">
          {articles.map((item) => (
            <article key={item.id} className="w-full sm:w-1/2 lg:w-1/3 px-4 mb-8">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4 bg-ink/5">
                {item.image_url && (
                  <Image src={item.image_url} alt={item.title} fill className="object-cover" />
                )}
              </div>
              <p className="font-mono text-xs tracking-wider uppercase text-orange mb-2.5">
                {new Date(item.published_at).toLocaleDateString("fr-FR", { dateStyle: "long" })}
              </p>
              <h4 className="font-bold text-lg mb-2.5 leading-snug">{item.title}</h4>
              <p className="text-ink-soft text-sm mb-3.5">{item.excerpt}</p>
              <Link
                href={`/blog/${item.slug}`}
                className="text-orange font-display font-bold text-sm"
              >
                Lire la suite ›
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}