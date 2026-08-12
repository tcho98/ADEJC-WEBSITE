import { getSupabaseAdmin, type MemberRow } from "@/lib/supabase";
import MembersAdminClient from "@/components/MembersAdminClient";
import AdminNav from "@/components/AdminNav";

export const dynamic = "force-dynamic";

export default async function AdminMembersPage() {
  // Lecture directe via la clé admin (cette page est déjà protégée par le
  // middleware) — la table members n'a aucune policy publique.
  const admin = getSupabaseAdmin();
  const { data } = await admin
    .from("members")
    .select("*")
    .order("created_at", { ascending: false });

  const members = (data ?? []) as MemberRow[];

  return (
    <main className="max-w-[900px] mx-auto px-6 py-16">
      <AdminNav current="/admin/members" />
      <h1 className="text-2xl font-bold mb-1">Membres inscrits</h1>
      <p className="text-ink-soft mb-10">
        Liste des personnes inscrites depuis le formulaire public "Nous rejoindre".
      </p>
      <MembersAdminClient initialMembers={members} />
    </main>
  );
}