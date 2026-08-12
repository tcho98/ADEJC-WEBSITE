"use client";

import { useState } from "react";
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
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-ink/10">
      <nav className="max-w-[1240px] mx-auto px-8 h-[82px] flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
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

        {/* Liens + bouton — visibles seulement à partir de md (desktop/tablette) */}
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

        <div className="hidden md:flex items-center gap-5">
          <Link href="/contact" className="btn btn-orange">
            Nous rejoindre
          </Link>
        </div>

        {/* Bouton hamburger — visible seulement en dessous de md (mobile) */}
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          className="md:hidden flex flex-col justify-center gap-1.5 w-10 h-10"
        >
          <span
            className={`block h-0.5 w-6 bg-blue transition-transform ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-blue transition-opacity ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-blue transition-transform ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/* Panneau mobile déroulant, animé (toujours dans le DOM, mais réduit
          à zéro et invisible quand fermé — c'est ce qui permet l'animation
          aussi bien à l'ouverture qu'à la fermeture). */}
      <div
        className={`md:hidden grid transition-[grid-template-rows] duration-300 ease-in-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div
            className={`border-t border-ink/10 bg-white px-8 py-6 transition-all duration-300 ease-in-out ${
              open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
            }`}
          >
            <div className="flex flex-col gap-5">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-base font-medium text-ink-soft hover:text-blue transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="btn btn-orange w-full justify-center mt-7"
            >
              Nous rejoindre
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}