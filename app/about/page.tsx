import Image from "next/image";
import { supabase, type MentorRow } from "@/lib/supabase";

// Page à ajuster ensemble : contenu de repère en attendant les vrais
// textes (fondateur, historique détaillé). Les mentors, eux, viennent
// maintenant de Supabase — gérables depuis /admin/mentors.
export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const { data } = await supabase
    .from("mentors")
    .select("*")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  const mentors = (data ?? []) as MentorRow[];

  return (
    <main>
      <section className="max-w-[900px] mx-auto px-8 py-20">
        <p className="eyebrow">À propos</p>
        <h1 className="text-3xl font-bold mb-6">
          Association pour le Développement et l&apos;Encadrement des Jeunes
          au Cameroun
        </h1>
        <p className="text-ink-soft mb-4">
          ADEJC est née à Douala en 2019 d&apos;un constat simple : la
          jeunesse camerounaise déborde de potentiel, mais manque souvent
          d&apos;un chemin clair entre l&apos;école, le quartier et l&apos;âge
          adulte.
        </p>
        <p className="text-ink-soft">
          [Texte de repère — à compléter avec l&apos;histoire complète de
          l&apos;association.]
        </p>
      </section>

      {/* ---- Fondateur ---- */}
      <section className="bg-offwhite py-20">
        <div className="max-w-[900px] mx-auto px-8 flex flex-col md:flex-row items-center gap-10">
          <div className="relative w-56 h-56 rounded-full overflow-hidden flex-shrink-0 bg-blue/10">
            {/* TODO: remplacer par la vraie photo de BASSONG Gael */}
            <Image src="/mentor-3.jpg" alt="BASSONG Gael" fill className="object-cover" />
          </div>
          <div>
            <p className="eyebrow">Le fondateur</p>
            <h2 className="text-2xl font-bold mb-3">BASSONG Gael</h2>
            <p className="text-ink-soft mb-3">
              [Repère — à remplacer par la vraie biographie : parcours,
              pourquoi il a créé ADEJC en 2019, sa vision pour la jeunesse de
              Douala.]
            </p>
            <p className="italic text-ink-soft">
              « [Citation du fondateur — à ajouter.] »
            </p>
          </div>
        </div>
      </section>

      {/* ---- Équipe / mentors (dynamique, gérable depuis /admin/mentors) ---- */}
      <section className="max-w-[1000px] mx-auto px-8 py-20">
        <p className="eyebrow">Notre équipe</p>
        <h2 className="text-2xl font-bold mb-10">Les mentors ADEJC</h2>

        {mentors.length === 0 ? (
          <p className="text-ink-soft">
            [Les mentors ajoutés depuis /admin/mentors apparaîtront ici.]
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {mentors.map((m) => (
              <div key={m.id}>
                <div className="relative aspect-square rounded-xl overflow-hidden mb-3 bg-ink/5">
                  {m.photo_url && (
                    <Image src={m.photo_url} alt={m.name} fill className="object-cover" />
                  )}
                </div>
                <p className="font-display font-semibold">{m.name}</p>
                {m.role && <p className="text-sm text-ink-soft">{m.role}</p>}
                {m.bio && <p className="text-sm text-ink-soft mt-1">{m.bio}</p>}
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}