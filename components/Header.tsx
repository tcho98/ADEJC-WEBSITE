import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/about", label: "À propos" },
  { href: "/events", label: "Événements" },
  { href: "/gallery", label: "Galerie" },
  { href: "/contact", label: "Contact" },
  { href: "/blog", label: "Blog" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-ink/10">
      <nav className="max-w-[1240px] mx-auto px-8 h-[82px] flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <Image src="/logo-icon.png" alt="ADEJC" width={40} height={40} />
          <span>
            <span className="block font-display font-extrabold text-lg text-blue leading-tight">
              ADEJC
            </span>
            <span className="block font-mono text-[0.55rem] tracking-wider text-ink-soft">
              DÉVELOPPEMENT DES JEUNES
            </span>
          </span>
        </Link>

        <div className="hidden md:flex gap-9">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-display text-sm font-medium text-ink-soft hover:text-blue transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-5">
          <Link
            href="/admin/login"
            className="hidden sm:block font-display text-sm font-semibold text-blue"
          >
            Connexion
          </Link>
          <Link href="/contact" className="btn btn-orange">
            Nous rejoindre
          </Link>
        </div>
      </nav>
    </header>
  );
}
