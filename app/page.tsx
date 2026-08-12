import { supabase, type EventRow } from "@/lib/supabase";
import Hero from "@/components/Hero";
import UpcomingEventCard from "@/components/UpcomingEventCard";
import Foundation from "@/components/Foundation";
import PartnerSection from "@/components/PartnerSection";
import MentorsSection from "@/components/MentorsSection";
import NewsGrid from "@/components/NewsGrid";
import StatsBar from "@/components/StatsBar";
import Newsletter from "@/components/Newsletter";

export const revalidate = 60; // re-génère la page toutes les 60s pour rester à jour

export default async function HomePage() {
  const { data } = await supabase
    .from("events")
    .select("*")
    .gte("event_date", new Date().toISOString())
    .order("event_date", { ascending: true })
    .limit(1)
    .maybeSingle();

  const nextEvent = data as EventRow | null;

  return (
    <main>
      <Hero />
      <UpcomingEventCard event={nextEvent} />
      <Foundation />
      <PartnerSection />
      <MentorsSection />
      <NewsGrid limit={3} />
      <StatsBar />
      <Newsletter />
    </main>
  );
}
