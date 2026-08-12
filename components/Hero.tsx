"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";

const SLIDES = [
  "/hero-basket.jpg",
  "/photo-tshirt.jpg",
  "/jersey-front.jpg",
  "/photo-casquette.jpg",
];

const AUTO_ROTATE_MS = 5000;

export default function Hero() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % SLIDES.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, AUTO_ROTATE_MS);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative min-h-[640px] flex items-center overflow-hidden">
      {SLIDES.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt="Jeunes de l'association ADEJC"
          fill
          priority={i === 0}
          className={`object-cover transition-opacity duration-1000 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-dark/75 via-blue-dark/55 to-blue-dark/90" />

      <button
        onClick={prev}
        aria-label="Photo précédente"
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full border border-white/40 text-white flex items-center justify-center hover:bg-white/10 transition"
      >
        ‹
      </button>
      <button
        onClick={next}
        aria-label="Photo suivante"
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full border border-white/40 text-white flex items-center justify-center hover:bg-white/10 transition"
      >
        ›
      </button>

      <div className="relative z-10 w-full text-center px-8 py-24">
        <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight">
          Le Parcours des Jeunes
          <span className="block text-5xl md:text-7xl font-extrabold text-orange leading-tight my-1.5">
            ADEJC
          </span>
        </h1>
        <p className="font-body italic text-white/90 text-xl mt-1.5">
          « Pour un avenir meilleur »
        </p>
        <p className="max-w-2xl mx-auto text-white/80 mt-6 mb-8">
          Nous sommes une association camerounaise basée à Douala, dédiée au
          développement et à l&apos;encadrement des jeunes à travers le mentorat
          et le sport — pour leur offrir une vraie alternative à la rue, à
          l&apos;alcool et aux dérives.
        </p>
        <Link href="/about" className="btn btn-orange">
          En savoir plus
        </Link>

        <div className="flex justify-center gap-2 mt-10">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Aller à la photo ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === current ? "w-6 bg-orange" : "w-1.5 bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}