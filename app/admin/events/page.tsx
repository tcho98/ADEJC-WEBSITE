import { supabase, type EventRow } from "@/lib/supabase";
import EventsAdminClient from "@/components/EventsAdminClient";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminEventsPage() {
  const { data } = await supabase
    .from("events")
    .select("*")
    .order("event_date", { ascending: true });

  const events = (data ?? []) as EventRow[];

  return (
    <main className="max-w-[900px] mx-auto px-6 py-16">
      <div className="flex items-center gap-6 mb-10 text-sm font-semibold">
        <span className="text-orange">Événements</span>
        <Link href="/admin/gallery" className="text-ink-soft hover:text-orange">
          Galerie →
        </Link>
      </div>
      <h1 className="text-2xl font-bold mb-1">Gérer les événements</h1>
      <p className="text-ink-soft mb-10">
        Ajoutez ou supprimez les événements affichés sur le site public.
      </p>
      <EventsAdminClient initialEvents={events} />
    </main>
  );
}