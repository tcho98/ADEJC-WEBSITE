import Image from "next/image";
import Link from "next/link";

const MENTOR_PHOTOS = ["/mentor-1.jpg", "/mentor-2.jpg", "/mentor-3.jpg"];

export default function MentorsSection() {
  return (
    <section className="bg-blue-dark text-white py-24">
      <div className="max-w-[1240px] mx-auto px-8 flex flex-col md:flex-row">
        <div className="flex-1 md:mr-10 mb-12 md:mb-0">
          <p className="eyebrow text-orange-light before:bg-orange-light">
            Nos mentors, nos forces
          </p>
          <h2 className="text-white text-2xl md:text-3xl font-bold mb-4">
            Des adultes de confiance, présents sur la durée
          </h2>
          <div className="flex gap-3.5 mb-5">
            {MENTOR_PHOTOS.map((src) => (
              <div key={src} className="relative w-1/3 aspect-square rounded-xl overflow-hidden">
                <Image src={src} alt="Mentor ADEJC" fill className="object-cover" />
              </div>
            ))}
          </div>
          <p className="text-white/65 text-sm mb-5">
            Nos mentors travaillent avec des jeunes de tous horizons —
            collégiens, lycéens, jeunes en recherche d&apos;emploi. Nous
            collaborons aussi avec des organisations communautaires et des
            institutions locales pour élargir notre impact.
          </p>
          <Link href="/about" className="text-orange-light font-display font-bold text-sm">
            En savoir plus ›
          </Link>
        </div>

        <div className="flex-1">
          <MissionBlock
            img="/photo-pullover.jpg"
            title="Notre mission"
            text="Prévenir la marginalisation des jeunes et créer une dynamique communautaire inclusive, à Douala comme dans les régions voisines."
          />
          <MissionBlock
            img="/photo-casquette.jpg"
            title="Notre vision"
            text="Bâtir une communauté où le sport et l'éducation se rejoignent, portée par des partenariats durables et l'engagement des anciens."
          />
        </div>
      </div>
    </section>
  );
}

function MissionBlock({ img, title, text }: { img: string; title: string; text: string }) {
  return (
    <div className="flex gap-4 mb-6 items-start">
      <div className="relative w-[120px] h-[100px] rounded-xl overflow-hidden flex-shrink-0">
        <Image src={img} alt="" fill className="object-cover" />
      </div>
      <div>
        <h4 className="text-orange-light text-base mb-2">{title}</h4>
        <p className="text-white/60 text-sm mb-2.5">{text}</p>
        <Link href="/about" className="text-orange-light font-display font-bold text-xs">
          En savoir plus ›
        </Link>
      </div>
    </div>
  );
}
