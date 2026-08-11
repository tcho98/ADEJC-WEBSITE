const STATS = [
  { n: "250+", l: "JEUNES ACCOMPAGNÉS" },
  { n: "40+", l: "MENTORS ACTIFS" },
  { n: "18", l: "TOURNOIS ORGANISÉS" },
  { n: "6", l: "PARTENAIRES" },
];

export default function StatsBar() {
  return (
    <div className="bg-blue-dark py-12">
      <div className="max-w-[1240px] mx-auto px-8 flex justify-around flex-wrap gap-8">
        {STATS.map((s) => (
          <div key={s.l} className="text-center text-white">
            <div className="font-display font-extrabold text-3xl text-orange-light">{s.n}</div>
            <div className="text-xs text-white/60 mt-1 font-mono">{s.l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
