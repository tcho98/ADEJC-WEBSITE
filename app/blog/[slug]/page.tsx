import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase, type ArticleRow } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const { data } = await supabase
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  const article = data as ArticleRow | null;

  if (!article) {
    notFound();
  }

  const paragraphs = article.content.split(/\n\s*\n/).filter(Boolean);

  return (
    <main className="max-w-[760px] mx-auto px-8 py-20">
      <Link href="/blog" className="text-sm font-semibold text-orange">
        ← Toutes les actualités
      </Link>

      <p className="font-mono text-xs tracking-wider uppercase text-orange mt-8 mb-3">
        {new Date(article.published_at).toLocaleDateString("fr-FR", { dateStyle: "long" })}
      </p>
      <h1 className="text-3xl font-bold mb-8 leading-tight">{article.title}</h1>

      {article.image_url && (
        <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-10">
          <Image src={article.image_url} alt={article.title} fill className="object-cover" />
        </div>
      )}

      <div className="prose">
        {paragraphs.length > 0 ? (
          paragraphs.map((p, i) => (
            <p key={i} className="text-ink-soft mb-5 leading-relaxed">
              {p}
            </p>
          ))
        ) : (
          <p className="text-ink-soft italic">Contenu à venir.</p>
        )}
      </div>
    </main>
  );
}