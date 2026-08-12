import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="pt-24 pb-8">
      <div className="max-w-[1240px] mx-auto px-8">
        <div className="flex flex-wrap pb-12 border-b border-ink/10">
          <div className="flex-[1.4] pr-10 min-w-[240px] mb-8">
            <div className="flex items-center gap-2.5">
              <Image src="/logo-icon.png" alt="ADEJC" width={36} height={36} />
              <span className="font-display font-extrabold text-lg text-blue">
                ADEJC
              </span>
            </div>
            <p className="text-sm text-ink-soft max-w-[280px] mt-3.5">
              Association camerounaise pour le développement des jeunes —
              mentorat et basketball, à Douala et au-delà.
            </p>
          </div>

          <FootCol
            title="Association"
            links={[
              ["À propos", "/about"],
              ["Nos programmes", "/about"],
              ["Nos mentors", "/about"],
              ["Rapports annuels", "/about"],
            ]}
          />
          <FootCol
            title="Aide"
            links={[
              ["Nous rejoindre", "/contact"],
              ["Devenir mentor", "/contact"],
              ["Faire un don", "/contact"],
              ["Contact", "/contact"],
            ]}
          />
          <FootCol
            title="Ressources"
            links={[
              ["Événements", "/events"],
              ["Blog", "/blog"],
              ["Galerie", "/gallery"],
              ["Presse", "/contact"],
            ]}
          />
        </div>
        <div className="flex justify-between flex-wrap gap-2.5 pt-6 text-sm text-ink-soft">
          <span>Douala, Cameroun — contact@adejc-cm.org</span>
          <div className="flex items-center gap-4">
            <span>© {new Date().getFullYear()} ADEJC. Tous droits réservés.</span>
            <Link href="/admin/login" className="text-ink-soft/50 hover:text-orange text-xs">
              Espace équipe
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FootCol({
  title,
  links,
}: {
  title: string;
  links: [string, string][];
}) {
  return (
    <div className="flex-1 min-w-[140px] mb-8">
      <h5 className="font-display text-sm text-orange mb-4">{title}</h5>
      <ul className="space-y-2.5">
        {links.map(([label, href]) => (
          <li key={label}>
            <Link href={href} className="text-sm text-ink-soft hover:text-orange">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}