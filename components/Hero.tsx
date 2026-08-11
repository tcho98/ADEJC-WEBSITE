import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[640px] flex items-center overflow-hidden">
      <Image
        src="/hero-basket.jpg"
        alt="Jeunes jouant au basketball à Douala"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-blue-dark/75 via-blue-dark/55 to-blue-dark/90" />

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
      </div>
    </section>
  );
}
