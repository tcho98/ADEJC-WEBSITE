import Image from "next/image";
import Link from "next/link";
import type { EventRow } from "@/lib/supabase";

export default function UpcomingEventCard({ event }: { event: EventRow | null }) {
  // Pas encore d'événement publié : on garde un exemple pour que la page
  // ne soit jamais vide, clairement identifiable comme tel.
  const display = event ?? {
    title: "Tournoi inter-quartiers ADEJC",
    description:
      "Un dimanche de basket, de rencontres et de mentorat ouvert à tous les jeunes du quartier — venez jouer, venez encourager.",
    location: "Douala",
    event_date: null,
    image_url: null,
  };

  return (
    <div className="max-w-[1240px] mx-auto px-8 relative z-10 -mt-40 mb-24">
      <div className="bg-white rounded-2xl shadow-2xl shadow-blue-dark/20 p-7 flex flex-col md:flex-row items-center">
        <div className="relative w-full md:w-[44%] md:mr-8 mb-6 md:mb-0 aspect-[4/3] rounded-2xl overflow-hidden flex-shrink-0">
          <Image
            src={display.image_url || "/jersey-front.jpg"}
            alt={display.title}
            fill
            className="object-cover"
          />
          <span className="absolute bottom-3.5 left-3.5 bg-blue-dark/90 text-white font-display font-bold text-xs px-3 py-1.5 rounded-md">
            ADEJC
          </span>
        </div>

        <div className="flex-1 relative w-full">
          <span className="absolute -top-16 right-0 bg-orange-light text-orange-dark font-display font-bold text-xs px-4 py-2 rounded-full hidden md:inline-block">
            {event ? "Événement à venir" : "Exemple — ajoutez le vôtre"}
          </span>

          {display.event_date && (
            <Countdown targetDate={display.event_date} />
          )}

          <h3 className="text-2xl font-bold mb-2.5">{display.title}</h3>
          <p className="text-ink-soft mb-4">{display.description}</p>
          <Link href="/contact" className="text-orange font-display font-bold text-sm">
            Nous rejoindre →
          </Link>
        </div>
      </div>
    </div>
  );
}

function Countdown({ targetDate }: { targetDate: string }) {
  const target = new Date(targetDate).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);

  const boxes = [
    [days, "JOURS"],
    [hours, "HR"],
    [minutes, "MIN"],
  ] as const;

  return (
    <div className="flex gap-3.5 mb-4">
      {boxes.map(([n, label]) => (
        <div key={label} className="text-center">
          <div className="bg-offwhite text-blue font-display font-extrabold text-xl rounded-lg w-[52px] h-[52px] flex items-center justify-center">
            {String(n).padStart(2, "0")}
          </div>
          <div className="text-[0.7rem] text-ink-soft mt-1.5 font-mono">{label}</div>
        </div>
      ))}
    </div>
  );
}
