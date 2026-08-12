import { supabase, type GalleryPhotoRow } from "@/lib/supabase";
import GalleryAdminClient from "@/components/GalleryAdminClient";
import AdminNav from "@/components/AdminNav";

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  const { data } = await supabase
    .from("gallery_photos")
    .select("*")
    .order("created_at", { ascending: false });

  const photos = (data ?? []) as GalleryPhotoRow[];

  return (
    <main className="max-w-[900px] mx-auto px-6 py-16">
      <AdminNav current="/admin/gallery" />
      <h1 className="text-2xl font-bold mb-1">Gérer la galerie</h1>
      <p className="text-ink-soft mb-10">
        Ajoutez ou supprimez les photos affichées sur la page publique Galerie.
      </p>
      <GalleryAdminClient initialPhotos={photos} />
    </main>
  );
}