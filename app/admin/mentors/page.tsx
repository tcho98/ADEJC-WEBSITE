import { supabase, type MentorRow } from "@/lib/supabase";
import MentorsAdminClient from "@/components/MentorsAdminClient";
import AdminNav from "@/components/AdminNav";

export const dynamic = "force-dynamic";

export default async function AdminMentorsPage() {
  const { data } = await supabase
    .from("mentors")
    .select("*")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  const mentors = (data ?? []) as MentorRow[];

  return (
    <main className="max-w-[900px] mx-auto px-6 py-16">
      <AdminNav current="/admin/mentors" />
      <h1 className="text-2xl font-bold mb-1">Gérer les mentors</h1>
      <p className="text-ink-soft mb-10">
        Ajoutez ou supprimez les mentors affichés sur la page À propos.
      </p>
      <MentorsAdminClient initialMentors={mentors} />
    </main>
  );
}