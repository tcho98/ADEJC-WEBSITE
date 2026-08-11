import Image from "next/image";

const PHOTOS = [
  "/hero-basket.jpg",
  "/photo-tshirt.jpg",
  "/photo-casquette.jpg",
  "/photo-pullover.jpg",
  "/jersey-front.jpg",
  "/jersey-back.jpg",
];

// Page à ajuster ensemble : reliée pour l'instant aux photos déjà générées.
// À terme, prévoir un vrai album lié aux événements passés.

export default function GalleryPage() {
  return (
    <main className="max-w-[1240px] mx-auto px-8 py-20">
      <p className="eyebrow">Galerie</p>
      <h1 className="text-3xl font-bold mb-10">Sur le terrain</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {PHOTOS.map((src) => (
          <div key={src} className="relative aspect-square rounded-xl overflow-hidden">
            <Image src={src} alt="" fill className="object-cover" />
          </div>
        ))}
      </div>
    </main>
  );
}
