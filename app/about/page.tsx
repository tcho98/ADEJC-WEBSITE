import Image from "next/image";

// Page à ajuster ensemble : contenu de repère en attendant les vrais
// textes/photos (fondateur, équipe, historique détaillé).

export default function AboutPage() {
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

      {/* ---- Équipe / mentors ---- */}
      <section className="max-w-[1000px] mx-auto px-8 py-20">
        <p className="eyebrow">Notre équipe</p>
        <h2 className="text-2xl font-bold mb-10">Les mentors ADEJC</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[
            { img: "/mentor-1.jpg", name: "[Nom à venir]", role: "Mentor" },
            { img: "/mentor-2.jpg", name: "[Nom à venir]", role: "Mentore" },
            { img: "/mentor-3.jpg", name: "[Nom à venir]", role: "Coach basket" },
          ].map((m) => (
            <div key={m.img}>
              <div className="relative aspect-square rounded-xl overflow-hidden mb-3">
                <Image src={m.img} alt={m.name} fill className="object-cover" />
              </div>
              <p className="font-display font-semibold">{m.name}</p>
              <p className="text-sm text-ink-soft">{m.role}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
