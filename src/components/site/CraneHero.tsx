export const CraneHero = () => (
  <svg viewBox="0 0 600 500" className="w-full h-auto animate-float-slow" aria-label="Crane lifting beam over construction site">
    <defs>
      <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="hsl(44 75% 68%)" />
        <stop offset="100%" stopColor="hsl(41 55% 44%)" />
      </linearGradient>
      <linearGradient id="bldg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="hsl(240 8% 18%)" />
        <stop offset="100%" stopColor="hsl(240 10% 8%)" />
      </linearGradient>
    </defs>

    {/* Sun / glow */}
    <circle cx="430" cy="140" r="70" fill="hsl(41 55% 54% / 0.12)" />
    <circle cx="430" cy="140" r="40" fill="hsl(41 55% 54% / 0.18)" />

    {/* Skyline buildings */}
    <g>
      <rect x="60" y="280" width="80" height="180" fill="url(#bldg)" stroke="hsl(41 55% 54% / 0.3)" />
      <rect x="150" y="230" width="100" height="230" fill="url(#bldg)" stroke="hsl(41 55% 54% / 0.3)" />
      <rect x="260" y="300" width="70" height="160" fill="url(#bldg)" stroke="hsl(41 55% 54% / 0.3)" />
      <rect x="340" y="250" width="90" height="210" fill="url(#bldg)" stroke="hsl(41 55% 54% / 0.3)" />
      <rect x="440" y="290" width="100" height="170" fill="url(#bldg)" stroke="hsl(41 55% 54% / 0.3)" />
      {/* windows */}
      {[0,1,2,3,4,5].map((r) => [0,1,2].map((c) => (
        <rect key={`a${r}${c}`} x={70+c*22} y={300+r*26} width="10" height="14" fill="hsl(41 55% 54% / 0.55)" />
      )))}
      {[0,1,2,3,4,5,6,7].map((r) => [0,1,2,3].map((c) => (
        <rect key={`b${r}${c}`} x={160+c*22} y={250+r*26} width="10" height="14" fill="hsl(44 75% 68% / 0.6)" />
      )))}
      {[0,1,2,3,4,5,6].map((r) => [0,1,2,3].map((c) => (
        <rect key={`c${r}${c}`} x={350+c*20} y={270+r*26} width="9" height="13" fill="hsl(41 55% 54% / 0.5)" />
      )))}
    </g>

    {/* Crane */}
    <g className="animate-crane-sway">
      <rect x="195" y="80" width="10" height="280" fill="url(#goldGrad)" />
      {/* Lattice */}
      {[0,1,2,3,4,5,6,7,8].map((i) => (
        <line key={i} x1="195" y1={100+i*30} x2="205" y2={120+i*30} stroke="hsl(41 55% 54%)" strokeWidth="1.5" />
      ))}
      {/* Top arm */}
      <rect x="80" y="80" width="320" height="8" fill="url(#goldGrad)" />
      {/* Counter weight */}
      <rect x="80" y="70" width="40" height="28" fill="hsl(240 8% 14%)" stroke="hsl(41 55% 54%)" />
      {/* Cable */}
      <line x1="320" y1="88" x2="320" y2="220" stroke="hsl(40 30% 96% / 0.7)" strokeWidth="1.2" />
      {/* Hook + beam */}
      <rect x="280" y="220" width="80" height="10" fill="url(#goldGrad)" />
      <circle cx="320" cy="218" r="4" fill="hsl(44 75% 68%)" />
      {/* Cabin */}
      <rect x="180" y="100" width="40" height="26" fill="hsl(240 8% 16%)" stroke="hsl(41 55% 54%)" />
    </g>

    {/* Ground */}
    <rect x="0" y="455" width="600" height="6" fill="hsl(41 55% 54%)" />
    <rect x="0" y="461" width="600" height="40" fill="hsl(240 12% 6%)" />

    {/* Worker silhouette */}
    <g transform="translate(390 410)">
      <circle cx="10" cy="0" r="6" fill="hsl(44 75% 68%)" />
      <rect x="6" y="6" width="8" height="18" fill="hsl(40 30% 96%)" />
      <rect x="4" y="24" width="4" height="14" fill="hsl(240 8% 18%)" />
      <rect x="12" y="24" width="4" height="14" fill="hsl(240 8% 18%)" />
    </g>
  </svg>
);
