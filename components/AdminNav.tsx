import Link from "next/link";

const SECTIONS = [
  { href: "/admin/events", label: "Événements" },
  { href: "/admin/gallery", label: "Galerie" },
  { href: "/admin/mentors", label: "Mentors" },
  { href: "/admin/articles", label: "Articles" },
  { href: "/admin/members", label: "Membres" },
];

export default function AdminNav({ current }: { current: string }) {
  return (
    <div className="flex items-center gap-6 mb-10 text-sm font-semibold flex-wrap">
      {SECTIONS.map((s) => (
        <Link
          key={s.href}
          href={s.href}
          className={s.href === current ? "text-orange" : "text-ink-soft hover:text-orange"}
        >
          {s.label}
        </Link>
      ))}
    </div>
  );
}