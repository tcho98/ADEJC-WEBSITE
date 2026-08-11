import Image from "next/image";
import { supabase, type GalleryPhotoRow } from "@/lib/supabase";

// Page rendue à la demande : toute nouvelle photo ajoutée depuis l'admin
// apparaît immédiatement, sans redéploiement du site.
export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const { data } = await supabase
    .from("gallery_photos")
    .select("*")
    .order("created_at", { ascending: false });

  const photos = (data ?? []) as GalleryPhotoRow[];

  return (
    <main className="max-w-[1240px] mx-auto px-8 py-20">
      <p className="eyebrow">Galerie</p>
      <h1 className="text-3xl font-bold mb-10">Sur le terrain</h1>

      {photos.length === 0 ? (
        <p className="text-ink-soft">
          Les premières photos arrivent bientôt — revenez après notre prochain événement.
        </p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {photos.map((photo, i) => (
            <div key={photo.id} className="relative aspect-square rounded-xl overflow-hidden">
              <Image
                src={photo.image_url}
                alt={photo.caption || ""}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 33vw"
                loading={i < 6 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>
      )}
    </main>
  );
}