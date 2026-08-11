import Image from "next/image";
import Link from "next/link";

const NEWS = [
  {
    img: "/hero-basket.jpg",
    date: "12 mai 2026",
    title: "Clôture de la 3ᵉ cohorte Jeunes Ambassadeurs",
    excerpt: "50 jeunes ont présenté leurs projets citoyens devant les autorités municipales.",
  },
  {
    img: "/photo-tshirt.jpg",
    date: "2 avril 2026",
    title: "Nouveau partenariat avec trois clubs sportifs",
    excerpt: "15 places d'entraînement garanties pour les jeunes d'ADEJC dès cette saison.",
  },
  {
    img: "/jersey-front.jpg",
    date: "20 février 2026",
    title: "Les nouveaux maillots ADEJC sont arrivés",
    excerpt: "Chaque maillot financé par un don porte le numéro d'un jeune de l'association.",
  },
  {
    img: "/photo-casquette.jpg",
    date: "14 janvier 2026",
    title: "Comment le mentorat change une trajectoire",
    excerpt: "Trois anciens bénéficiaires racontent leur parcours avec ADEJC.",
  },
  {
    img: "/photo-pullover.jpg",
    date: "13 janvier 2026",
    title: "Portrait : une bénévole engagée depuis 2021",
    excerpt: "Rencontre avec une mentore qui accompagne huit jeunes chaque semaine.",
  },
  {
    img: "/jersey-back.jpg",
    date: "12 janvier 2026",
    title: "Comment rejoindre le programme ADEJC",
    excerpt: "Tout ce qu'il faut savoir pour inscrire un jeune ou devenir mentor.",
  },
];

export default function NewsGrid() {
  return (
    <section id="actualites" className="py-24">
      <div className="max-w-[1240px] mx-auto px-8">
        <h2 className="text-3xl font-bold mb-11">Toutes les actualités</h2>
        <div className="flex flex-wrap -mx-4">
          {NEWS.map((item) => (
            <article key={item.title} className="w-full sm:w-1/2 lg:w-1/3 px-4 mb-8">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4">
                <Image src={item.img} alt={item.title} fill className="object-cover" />
              </div>
              <p className="font-mono text-xs tracking-wider uppercase text-orange mb-2.5">
                {item.date}
              </p>
              <h4 className="font-bold text-lg mb-2.5 leading-snug">{item.title}</h4>
              <p className="text-ink-soft text-sm mb-3.5">{item.excerpt}</p>
              <Link href="/blog" className="text-orange font-display font-bold text-sm">
                Lire la suite ›
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
