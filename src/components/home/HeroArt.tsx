/**
 * Composición editorial vectorial para el hero: papeles superpuestos, un
 * regalo con moño, sobre, etiqueta colgante y cinta. Se reemplaza por la
 * fotografía de campaña cuando se carga `hero_image` en la configuración.
 */
export function HeroArt() {
  return (
    <svg viewBox="0 0 640 640" className="h-full w-full" role="img" aria-label="Composición de papeles de regalo, sobres y cintas">
      <defs>
        <pattern id="h-dots" width="18" height="18" patternUnits="userSpaceOnUse">
          <rect width="18" height="18" fill="#D9B7BE" />
          <circle cx="5" cy="5" r="2.2" fill="#F8F4EE" />
          <circle cx="14" cy="14" r="2.2" fill="#773B59" opacity="0.55" />
        </pattern>
        <pattern id="h-stripes" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
          <rect width="14" height="14" fill="#A7AD99" />
          <rect width="4" height="14" fill="#F8F4EE" opacity="0.8" />
        </pattern>
        <pattern id="h-flor" width="34" height="34" patternUnits="userSpaceOnUse">
          <rect width="34" height="34" fill="#642C42" />
          {[0, 72, 144, 216, 288].map((r) => (
            <ellipse key={r} cx="17" cy="10" rx="3.6" ry="6" fill="#D9B7BE" opacity="0.9" transform={`rotate(${r} 17 17)`} />
          ))}
          <circle cx="17" cy="17" r="2.6" fill="#C9A54C" />
          <circle cx="0" cy="0" r="1.6" fill="#F8F4EE" opacity="0.6" />
          <circle cx="34" cy="34" r="1.6" fill="#F8F4EE" opacity="0.6" />
        </pattern>
        <linearGradient id="h-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8C6D24" />
          <stop offset="0.5" stopColor="#F4E1A1" />
          <stop offset="1" stopColor="#A88A4A" />
        </linearGradient>
        <linearGradient id="h-roll" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.2" />
          <stop offset="0.35" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="1" stopColor="#000" stopOpacity="0.28" />
        </linearGradient>
        <radialGradient id="h-shadow">
          <stop offset="0" stopColor="#45413F" stopOpacity="0.28" />
          <stop offset="1" stopColor="#45413F" stopOpacity="0" />
        </radialGradient>
        <filter id="h-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#45413F" floodOpacity="0.18" />
        </filter>
      </defs>

      {/* hojas de fondo */}
      <g filter="url(#h-soft)">
        <rect x="60" y="70" width="330" height="420" fill="#F3E8CF" transform="rotate(-9 225 280)" />
        <rect x="250" y="40" width="320" height="400" fill="url(#h-dots)" transform="rotate(7 410 240)" />
        <rect x="130" y="150" width="300" height="380" fill="#FFFFFF" transform="rotate(-2 280 340)" />
      </g>

      {/* cartulinas en abanico */}
      <g filter="url(#h-soft)">
        {["#773B59", "#D9B7BE", "#A7AD99", "#C9A54C"].map((c, i) => (
          <rect key={c} x="70" y="360" width="190" height="130" fill={c} transform={`rotate(${-28 + i * 9} 165 500)`} />
        ))}
      </g>

      {/* rollo de papel */}
      <g filter="url(#h-soft)" transform="rotate(-24 420 480)">
        <rect x="250" y="450" width="360" height="74" rx="4" fill="url(#h-flor)" />
        <rect x="250" y="450" width="360" height="74" rx="4" fill="url(#h-roll)" />
        <ellipse cx="610" cy="487" rx="12" ry="37" fill="#4A1F31" />
        <ellipse cx="610" cy="487" rx="6" ry="17" fill="#B98B5E" />
      </g>

      {/* regalo */}
      <ellipse cx="400" cy="420" rx="120" ry="16" fill="url(#h-shadow)" />
      <g filter="url(#h-soft)">
        <rect x="300" y="250" width="200" height="165" fill="url(#h-stripes)" />
        <rect x="290" y="226" width="220" height="40" fill="#A7AD99" />
        <rect x="290" y="226" width="220" height="40" fill="#000" opacity="0.06" />
        <rect x="388" y="226" width="24" height="189" fill="#642C42" />
        <rect x="300" y="320" width="200" height="16" fill="#642C42" opacity="0.92" />
      </g>
      {/* moño */}
      <g transform="translate(400 222)">
        <path d="M0 0 C-22 -46 -78 -50 -76 -18 C-74 10 -26 10 0 0Z" fill="#773B59" />
        <path d="M0 0 C22 -46 78 -50 76 -18 C74 10 26 10 0 0Z" fill="#642C42" />
        <path d="M-6 2 L-34 54 L-22 50 L-16 64 Z" fill="#642C42" />
        <path d="M6 2 L34 54 L22 50 L16 64 Z" fill="#773B59" />
        <ellipse cx="0" cy="0" rx="13" ry="11" fill="#4A1F31" />
        <path d="M-40 -22 C-30 -30 -18 -26 -10 -12" stroke="#fff" strokeOpacity="0.25" strokeWidth="3" fill="none" />
      </g>

      {/* sobre */}
      <g filter="url(#h-soft)" transform="rotate(11 170 250)">
        <rect x="70" y="180" width="200" height="132" fill="#FBFAF7" />
        <path d="M70 180 L170 252 L270 180" fill="none" stroke="#45413F" strokeOpacity="0.2" strokeWidth="1.5" />
        <circle cx="170" cy="250" r="14" fill="#642C42" />
        <path d="M164 250 h12 M170 244 v12" stroke="#F8F4EE" strokeWidth="1.6" />
      </g>

      {/* etiqueta colgante */}
      <g transform="rotate(-14 520 160)">
        <path d="M470 120 H560 V210 H470 L452 165Z" fill="url(#h-gold)" />
        <circle cx="470" cy="165" r="6" fill="#F8F4EE" />
        <path d="M470 165 C430 150 420 100 400 70" stroke="#642C42" strokeWidth="1.8" fill="none" />
        <path d="M488 155 H545 M488 170 H535 M488 185 H540" stroke="#45413F" strokeOpacity="0.35" strokeWidth="2" />
      </g>

      {/* cinta suelta */}
      <path d="M40 600 C140 540 210 620 300 570 S470 540 600 610" stroke="#773B59" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M40 612 C140 552 210 632 300 582 S470 552 600 622" stroke="#D9B7BE" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.8" />
    </svg>
  );
}
