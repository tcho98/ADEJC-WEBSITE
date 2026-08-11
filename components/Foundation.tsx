import Image from "next/image";
import Link from "next/link";

export default function Foundation() {
  return (
    <section id="fondation" className="bg-offwhite py-24">
      <div className="max-w-[1240px] mx-auto px-8 flex flex-col md:flex-row items-center">
        <div className="relative w-full md:flex-1 md:mr-8 h-[480px] mb-10 md:mb-0">
          <div className="absolute top-0 left-0 w-[56%] h-[60%] rounded-2xl overflow-hidden shadow-xl">
            <Image src="/hero-basket.jpg" alt="" fill className="object-cover" />
          </div>
          <div className="absolute top-[14%] left-[34%] w-[52%] h-[56%] rounded-2xl overflow-hidden border-4 border-white shadow-xl">
            <Image src="/photo-tshirt.jpg" alt="" fill className="object-cover" />
          </div>
          <div className="absolute bottom-0 right-[6%] w-[38%] h-[34%] rounded-2xl overflow-hidden border-4 border-white shadow-xl">
            <Image src="/photo-casquette.jpg" alt="" fill className="object-cover" />
          </div>
        </div>

        <div className="flex-1">
          <p className="eyebrow">Notre fondation</p>
          <h2 className="text-2xl md:text-3xl font-bold mb-5 leading-tight">
            Association pour le Développement et l&apos;Encadrement des Jeunes
            au Cameroun
          </h2>
          <p className="text-ink-soft mb-4">
            ADEJC est née à Douala en 2019 d&apos;un constat simple : la
            jeunesse camerounaise déborde de potentiel, mais manque souvent
            d&apos;un chemin clair entre l&apos;école, le quartier et l&apos;âge
            adulte.
          </p>
          <p className="text-ink-soft mb-6">
            Notre mission repose sur deux piliers concrets : un{" "}
            <strong className="text-ink">mentorat individuel</strong> qui
            accompagne chaque jeune sur la durée, et le{" "}
            <strong className="text-ink">basketball</strong> comme terrain
            d&apos;expression, de discipline et de lien social.
          </p>
          <Link href="/about" className="btn btn-outline">
            En savoir plus
          </Link>
        </div>
      </div>
    </section>
  );
}
