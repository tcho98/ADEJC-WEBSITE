import Image from "next/image";
import Link from "next/link";

export default function PartnerSection() {
  return (
    <section className="py-24">
      <div className="max-w-[1240px] mx-auto px-8 flex flex-col md:flex-row items-center">
        <div className="flex-1 md:mr-8 mb-10 md:mb-0">
          <p className="eyebrow">Notre pilier local</p>
          <h2 className="text-2xl md:text-3xl font-bold mb-5 leading-tight">
            Partenariat avec les clubs sportifs de Douala
          </h2>
          <p className="text-ink-soft mb-4">
            ADEJC collabore avec les clubs de basketball et les centres
            communautaires du Littoral pour offrir un accès régulier à des
            terrains, des équipements et des entraîneurs qualifiés.
          </p>
          <p className="text-ink-soft mb-6">
            Ensemble, nous construisons des conditions où les jeunes peuvent
            s&apos;entraîner, apprendre et grandir dans un cadre sûr et
            structuré, plusieurs fois par semaine, toute l&apos;année.
          </p>
          <Link href="/about" className="btn btn-outline">
            En savoir plus
          </Link>
        </div>
        <div className="relative flex-1 w-full aspect-[4/3.2] rounded-2xl overflow-hidden">
          <Image src="/jersey-back.jpg" alt="Maillot ADEJC" fill className="object-cover" />
        </div>
      </div>
    </section>
  );
}
