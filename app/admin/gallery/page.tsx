import { supabase, type GalleryPhotoRow } from "@/lib/supabase";
import GalleryAdminClient from "@/components/GalleryAdminClient";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  const { data } = await supabase
    .from("gallery_photos")
    .select("*")
    .order("created_at", { ascending: false });

  const photos = (data ?? []) as GalleryPhotoRow[];

  return (
    <main className="max-w-[900px] mx-auto px-6 py-16">
      <div className="flex items-center gap-6 mb-10 text-sm font-semibold">
        <Link href="/admin/events" className="text-ink-soft hover:text-orange">
          ← Événements
        </Link>
        <span className="text-orange">Galerie</span>
      </div>
      <h1 className="text-2xl font-bold mb-1">Gérer la galerie</h1>
      <p className="text-ink-soft mb-10">
        Ajoutez ou supprimez les photos affichées sur la page publique Galerie.
      </p>
      <GalleryAdminClient initialPhotos={photos} />
    </main>
  );
}