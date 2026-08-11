import Image from "next/image";
import { supabase, type EventRow } from "@/lib/supabase";

export const revalidate = 60;

export default async function EventsPage() {
  const { data } = await supabase
    .from("events")
    .select("*")
    .order("event_date", { ascending: true });

  const events = (data ?? []) as EventRow[];

  return (
    <main className="max-w-[1000px] mx-auto px-8 py-20">
      <p className="eyebrow">Événements</p>
      <h1 className="text-3xl font-bold mb-10">Nos prochains rendez-vous</h1>

      {events.length === 0 && (
        <p className="text-ink-soft">
          Aucun événement publié pour le moment — revenez bientôt.
        </p>
      )}

      <div className="space-y-6">
        {events.map((ev) => (
          <div
            key={ev.id}
            className="flex flex-col md:flex-row gap-6 border border-ink/10 rounded-2xl p-6"
          >
            {ev.image_url && (
              <div className="relative w-full md:w-64 aspect-[4/3] rounded-xl overflow-hidden flex-shrink-0">
                <Image src={ev.image_url} alt={ev.title} fill className="object-cover" />
              </div>
            )}
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-orange mb-2">
                {new Date(ev.event_date).toLocaleString("fr-FR", {
                  dateStyle: "long",
                  timeStyle: "short",
                })}
                {ev.location && ` — ${ev.location}`}
              </p>
              <h2 className="text-xl font-bold mb-2">{ev.title}</h2>
              <p className="text-ink-soft">{ev.description}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
