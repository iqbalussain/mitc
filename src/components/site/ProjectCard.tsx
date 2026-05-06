import { MapPin, ArrowUpRight } from "lucide-react";

const seedFor = (s: string) => s.split("").reduce((a, c) => a + c.charCodeAt(0), 0);

export const ProjectCard = ({ title, type, location, year }: { title: string; type: string; location: string; year: string }) => {
  const seed = seedFor(title);
  const h1 = (seed * 7) % 360;
  return (
    <article className="group relative overflow-hidden rounded-xl border border-border bg-card hover:border-gold/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-gold">
      <div className="aspect-[4/3] overflow-hidden bg-secondary relative">
        {/* Procedural construction-style SVG */}
        <svg viewBox="0 0 400 300" className="w-full h-full transition-transform duration-500 group-hover:scale-110">
          <defs>
            <linearGradient id={`pg${seed}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={`hsl(${h1} 18% 22%)`} />
              <stop offset="100%" stopColor="hsl(240 12% 6%)" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill={`url(#pg${seed})`} />
          {/* sun */}
          <circle cx="320" cy="80" r="36" fill="hsl(41 55% 54% / 0.25)" />
          {/* buildings */}
          {Array.from({ length: 6 }).map((_, i) => {
            const w = 40 + ((seed + i * 13) % 30);
            const h = 90 + ((seed * (i + 1)) % 130);
            const x = i * 60 + 10;
            return (
              <g key={i}>
                <rect x={x} y={300 - h} width={w} height={h} fill="hsl(240 8% 14%)" stroke="hsl(41 55% 54% / 0.5)" />
                {Array.from({ length: Math.floor(h / 20) }).map((_, r) =>
                  Array.from({ length: Math.floor(w / 12) }).map((_, c) => (
                    <rect key={`${r}-${c}`} x={x + 4 + c * 12} y={300 - h + 6 + r * 20} width="6" height="10" fill={`hsl(${(h1 + 41) % 360} 55% 54% / ${(r + c) % 3 === 0 ? 0.7 : 0.3})`} />
                  ))
                )}
              </g>
            );
          })}
          {/* crane */}
          <line x1="80" y1="40" x2="80" y2="220" stroke="hsl(41 55% 54%)" strokeWidth="3" />
          <line x1="40" y1="40" x2="180" y2="40" stroke="hsl(41 55% 54%)" strokeWidth="3" />
          <line x1="120" y1="40" x2="120" y2="120" stroke="hsl(40 30% 96% / 0.6)" />
          <rect x="100" y="118" width="40" height="6" fill="hsl(44 75% 68%)" />
          {/* ground */}
          <rect x="0" y="285" width="400" height="15" fill="hsl(41 55% 54% / 0.4)" />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
        <div className="absolute top-3 left-3 px-2.5 py-1 text-[10px] uppercase tracking-wider rounded-full bg-gold/95 text-ink font-semibold">
          {type}
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5 transform transition-transform duration-300 group-hover:-translate-y-1">
        <h3 className="font-display text-xl text-bone leading-tight mb-2">{title}</h3>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><MapPin size={12} className="text-gold" />{location} · {year}</span>
          <ArrowUpRight size={16} className="text-gold opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>
    </article>
  );
};
