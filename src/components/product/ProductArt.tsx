import type { ArtKind } from "@/lib/types";

/**
 * Ilustración vectorial que reemplaza a la fotografía mientras no se cargue
 * la imagen real del producto. Es deliberadamente esquemática: no pretende
 * reproducir el diseño real del producto.
 */

type Props = {
  kind: ArtKind;
  seed: string;
  swatch?: string | null;
  palette?: string[];
  className?: string;
  /** Muestra la leyenda "Imagen ilustrativa" */
  label?: boolean;
  /** Cambia el encuadre (para galerías) */
  view?: number;
};

function h(s: string) {
  let x = 2166136261;
  for (let i = 0; i < s.length; i++) {
    x ^= s.charCodeAt(i);
    x = Math.imul(x, 16777619);
  }
  return Math.abs(x);
}

const METAL: Record<string, [string, string]> = {
  "#C9A54C": ["#8C6D24", "#F4E1A1"],
  "#BFC3C7": ["#878C92", "#F4F6F8"],
  "#A88A4A": ["#6E5A2C", "#DCC48C"],
};

function shade(hex: string, amt: number) {
  const n = hex.replace("#", "");
  const c = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16));
  const out = c.map((v) => Math.max(0, Math.min(255, Math.round(v + (amt > 0 ? (255 - v) * amt : v * amt)))));
  return `#${out.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

function Pattern({ id, type, fg, bg, accent }: { id: string; type: number; fg: string; bg: string; accent: string }) {
  switch (type % 9) {
    case 0:
      return (
        <pattern id={id} width="18" height="18" patternUnits="userSpaceOnUse">
          <rect width="18" height="18" fill={bg} />
          <circle cx="4.5" cy="4.5" r="2.4" fill={fg} />
          <circle cx="13.5" cy="13.5" r="2.4" fill={accent} />
        </pattern>
      );
    case 1:
      return (
        <pattern id={id} width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="16" height="16" fill={bg} />
          <rect width="5" height="16" fill={fg} />
          <rect x="9" width="1.5" height="16" fill={accent} />
        </pattern>
      );
    case 2:
      return (
        <pattern id={id} width="20" height="20" patternUnits="userSpaceOnUse">
          <rect width="20" height="20" fill={bg} />
          <path d="M10 2 L18 10 L10 18 L2 10Z" fill="none" stroke={fg} strokeWidth="1.6" />
          <circle cx="10" cy="10" r="1.8" fill={accent} />
        </pattern>
      );
    case 3:
      return (
        <pattern id={id} width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="24" height="24" fill={bg} />
          <path d="M12 4 l2 5 5 .4-4 3.4 1.3 5-4.3-2.8-4.3 2.8 1.3-5-4-3.4 5-.4z" fill={fg} />
          <circle cx="2" cy="22" r="1.4" fill={accent} />
        </pattern>
      );
    case 4:
      return (
        <pattern id={id} width="22" height="22" patternUnits="userSpaceOnUse">
          <rect width="22" height="22" fill={bg} />
          {[0, 72, 144, 216, 288].map((r) => (
            <ellipse key={r} cx="11" cy="6.5" rx="2.6" ry="4.2" fill={fg} transform={`rotate(${r} 11 11)`} opacity="0.9" />
          ))}
          <circle cx="11" cy="11" r="2" fill={accent} />
        </pattern>
      );
    case 5:
      return (
        <pattern id={id} width="24" height="12" patternUnits="userSpaceOnUse">
          <rect width="24" height="12" fill={bg} />
          <path d="M0 6 Q6 0 12 6 T24 6" fill="none" stroke={fg} strokeWidth="2" />
          <circle cx="18" cy="10" r="1" fill={accent} />
        </pattern>
      );
    case 6:
      return (
        <pattern id={id} width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="16" fill={bg} />
          <rect width="8" height="8" fill={fg} opacity="0.85" />
          <rect x="8" y="8" width="8" height="8" fill={fg} opacity="0.85" />
          <path d="M0 4 H16 M4 0 V16" stroke={accent} strokeWidth="0.8" opacity="0.6" />
        </pattern>
      );
    case 7:
      return (
        <pattern id={id} width="26" height="26" patternUnits="userSpaceOnUse">
          <rect width="26" height="26" fill={bg} />
          <rect x="3" y="5" width="3" height="7" fill={fg} transform="rotate(25 4 8)" />
          <rect x="16" y="2" width="3" height="7" fill={accent} transform="rotate(-30 17 5)" />
          <circle cx="20" cy="19" r="2" fill={fg} />
          <rect x="6" y="17" width="3" height="6" fill={accent} transform="rotate(60 7 20)" />
        </pattern>
      );
    default:
      return (
        <pattern id={id} width="20" height="20" patternUnits="userSpaceOnUse">
          <rect width="20" height="20" fill={bg} />
          <path d="M10 15 C4 10 4 5 7.5 5 C9 5 10 6.5 10 6.5 C10 6.5 11 5 12.5 5 C16 5 16 10 10 15Z" fill={fg} />
        </pattern>
      );
  }
}

function XmasPattern({ id, type, fg, bg, accent }: { id: string; type: number; fg: string; bg: string; accent: string }) {
  switch (type % 4) {
    case 0:
      return (
        <pattern id={id} width="22" height="26" patternUnits="userSpaceOnUse">
          <rect width="22" height="26" fill={bg} />
          <path d="M11 3 L17 13 H14 L18 20 H4 L8 13 H5Z" fill={fg} />
          <rect x="10" y="20" width="2" height="3" fill={accent} />
        </pattern>
      );
    case 1:
      return (
        <pattern id={id} width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="24" height="24" fill={bg} />
          <g stroke={fg} strokeWidth="1.3" strokeLinecap="round">
            <path d="M12 4 V20 M5 8 L19 16 M19 8 L5 16" />
          </g>
          <circle cx="2" cy="2" r="1.2" fill={accent} />
        </pattern>
      );
    case 2:
      return (
        <pattern id={id} width="20" height="20" patternUnits="userSpaceOnUse">
          <rect width="20" height="20" fill={bg} />
          <path d="M10 3 l1.8 4.3 4.6.3-3.5 3 1.1 4.5-4-2.5-4 2.5 1.1-4.5-3.5-3 4.6-.3z" fill={fg} />
          <circle cx="2" cy="17" r="1" fill={accent} />
        </pattern>
      );
    default:
      return (
        <pattern id={id} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <rect width="14" height="14" fill={bg} />
          <rect width="5" height="14" fill={fg} />
          <rect x="7" width="2" height="14" fill={accent} />
        </pattern>
      );
  }
}

export function ProductArt({ kind, seed, swatch, palette = [], className, label = false, view = 0 }: Props) {
  const n = h(seed);
  const uid = `a${n.toString(36)}${view}`;
  const c0 = swatch ?? palette[0] ?? "#773B59";
  const c1 = palette[1] ?? "#F8F4EE";
  const c2 = palette[2] ?? "#D9B7BE";
  const metal = METAL[c0.toUpperCase()];
  const sheetFill = metal ? `url(#${uid}m)` : c0;
  const bgTone = ["#F3EDE4", "#EFE7DC", "#F1E8E3", "#ECEDE6"][(n + view) % 4];
  const tilt = ((n % 7) - 3) * 1.2 + view * 4;

  return (
    <div className={`relative overflow-hidden ${className ?? ""}`} style={{ background: bgTone }}>
      <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label="Imagen ilustrativa del producto">
        <defs>
          <radialGradient id={`${uid}s`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#45413F" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#45413F" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${uid}m`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={metal?.[0] ?? shade(c0, -0.25)} />
            <stop offset="45%" stopColor={metal?.[1] ?? shade(c0, 0.45)} />
            <stop offset="60%" stopColor={metal?.[1] ?? shade(c0, 0.3)} />
            <stop offset="100%" stopColor={metal?.[0] ?? shade(c0, -0.3)} />
          </linearGradient>
          <linearGradient id={`${uid}r`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#000" stopOpacity="0.18" />
            <stop offset="35%" stopColor="#fff" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#000" stopOpacity="0.25" />
          </linearGradient>
          {kind === "wrap-xmas" ? (
            <XmasPattern id={`${uid}p`} type={n} fg={c0} bg={c1} accent={c2} />
          ) : (
            <Pattern id={`${uid}p`} type={kind === "sheet-pattern" ? (n % 3) + 5 : n} fg={c0} bg={c1} accent={c2} />
          )}
          <Pattern id={`${uid}q`} type={(n >> 3) % 9} fg={c0} bg="#ffffff" accent={c2} />
        </defs>

        {/* sombra de apoyo */}
        <ellipse cx="200" cy="330" rx="150" ry="22" fill={`url(#${uid}s)`} />

        {(kind === "wrap" || kind === "wrap-xmas") && (
          <g>
            <g transform={`rotate(${tilt - 8} 200 200)`}>
              <rect x="70" y="80" width="250" height="220" fill={`url(#${uid}p)`} />
              <rect x="70" y="80" width="250" height="220" fill="none" stroke="#000" strokeOpacity="0.06" />
            </g>
            <g transform={`rotate(${-18 + view * 6} 220 260)`}>
              <rect x="70" y="232" width="300" height="56" rx="4" fill={`url(#${uid}p)`} />
              <rect x="70" y="232" width="300" height="56" rx="4" fill={`url(#${uid}r)`} />
              <ellipse cx="370" cy="260" rx="9" ry="28" fill={shade(c1, -0.12)} />
              <ellipse cx="370" cy="260" rx="4" ry="13" fill="#B98B5E" opacity="0.6" />
            </g>
          </g>
        )}

        {kind === "sheet" && (
          <g transform={`rotate(${tilt} 200 200)`}>
            <rect x="98" y="98" width="200" height="240" fill={shade(c0, -0.08)} opacity="0.9" transform="rotate(-7 200 220)" />
            <rect x="104" y="92" width="200" height="240" fill={shade(c0, 0.1)} transform="rotate(4 200 210)" />
            <rect x="100" y="80" width="200" height="240" fill={sheetFill} />
            <rect x="100" y="80" width="200" height="240" fill="none" stroke="#000" strokeOpacity="0.08" />
            <path d="M300 280 L300 320 L262 320Z" fill="#000" opacity="0.06" />
            {c0.toUpperCase() === "#74ACDF" && (
              <g>
                <rect x="100" y="160" width="200" height="80" fill="#fff" />
                <circle cx="200" cy="200" r="14" fill="#F6B40E" />
              </g>
            )}
          </g>
        )}

        {kind === "sheet-pattern" && (
          <g transform={`rotate(${tilt} 200 200)`}>
            <rect x="110" y="96" width="200" height="240" fill="#fff" transform="rotate(5 200 210)" />
            <rect x="100" y="80" width="200" height="240" fill={`url(#${uid}p)`} />
            <rect x="100" y="80" width="200" height="240" fill={c0} opacity="0.18" />
            <rect x="100" y="80" width="200" height="240" fill="none" stroke="#000" strokeOpacity="0.08" />
          </g>
        )}

        {kind === "card-duo" && (
          <g>
            <g transform={`rotate(${-10 + tilt} 170 200)`}>
              <rect x="80" y="90" width="170" height="220" fill={`url(#${uid}q)`} />
              <rect x="80" y="90" width="170" height="220" fill="none" stroke="#000" strokeOpacity="0.08" />
            </g>
            <g transform={`rotate(${8 + tilt} 240 200)`}>
              {palette.length >= 2 && !swatch ? (
                <>
                  <path d="M150 80 H320 V300Z" fill={palette[0]} />
                  <path d="M150 80 L320 300 H150Z" fill={palette[1]} />
                </>
              ) : (
                <rect x="150" y="80" width="170" height="220" fill={sheetFill} />
              )}
              <rect x="150" y="80" width="170" height="220" fill="none" stroke="#000" strokeOpacity="0.08" />
            </g>
          </g>
        )}

        {(kind === "envelope" || kind === "envelope-pattern") && (
          <g transform={`rotate(${tilt} 200 200)`}>
            <rect x="96" y="128" width="230" height="160" fill={shade(c0, -0.06)} transform="rotate(-6 210 210)" opacity="0.8" />
            <rect x="80" y="120" width="240" height="160" fill={kind === "envelope-pattern" ? `url(#${uid}p)` : sheetFill} />
            <path d="M80 120 L200 205 L320 120" fill="none" stroke="#000" strokeOpacity="0.16" strokeWidth="1.5" />
            <path d="M80 280 L175 195 M320 280 L225 195" stroke="#000" strokeOpacity="0.08" strokeWidth="1.2" />
            <rect x="80" y="120" width="240" height="160" fill="none" stroke="#000" strokeOpacity="0.1" />
          </g>
        )}

        {kind === "kraft" && (
          <g>
            <g transform={`rotate(${tilt - 6} 200 200)`}>
              <rect x="90" y="90" width="210" height="230" fill="#C49A6C" />
              <rect x="90" y="90" width="210" height="230" fill="#000" opacity="0.04" />
              <rect x="100" y="80" width="210" height="230" fill={c0} />
            </g>
            <g transform={`rotate(${14 - view * 4} 280 150)`}>
              <path d="M245 120 H320 V200 H245 L230 160Z" fill="#F8F4EE" stroke="#000" strokeOpacity="0.1" />
              <circle cx="246" cy="160" r="5" fill={bgTone} stroke="#000" strokeOpacity="0.15" />
              <path d="M246 160 C215 150 200 110 180 90" stroke="#773B59" strokeWidth="1.6" fill="none" />
              <path d="M262 150 H305 M262 162 H295 M262 174 H300" stroke="#45413F" strokeOpacity="0.35" strokeWidth="1.5" />
            </g>
          </g>
        )}

        {kind === "notes" && (
          <g>
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${70 + i * 85} ${150 - (i % 2) * 30}) rotate(${(i - 1) * 8 + tilt})`}>
                {i === 1 ? (
                  <>
                    <circle cx="60" cy="60" r="62" fill={shade(palette[i] ?? c0, -0.1)} />
                    <circle cx="60" cy="56" r="62" fill={palette[i] ?? c0} />
                  </>
                ) : (
                  <>
                    <rect x="0" y="6" width="120" height="120" fill={shade(palette[i] ?? c0, -0.1)} />
                    <rect x="0" y="0" width="120" height="120" fill={palette[i] ?? c0} />
                  </>
                )}
              </g>
            ))}
          </g>
        )}

        {kind === "ream" && (
          <g transform={`rotate(${tilt} 200 220)`}>
            <path d="M90 170 L210 130 L320 170 L200 210Z" fill={c1 === "#F8F4EE" ? "#fff" : c1} />
            <path d="M90 170 L200 210 L200 290 L90 250Z" fill={c0} />
            <path d="M200 210 L320 170 L320 250 L200 290Z" fill={shade(c0, -0.15)} />
            {[0, 1, 2, 3, 4].map((i) => (
              <path key={i} d={`M90 ${180 + i * 14} L200 ${220 + i * 14}`} stroke="#fff" strokeOpacity="0.35" />
            ))}
            <path d="M120 180 L190 205 L190 235 L120 210Z" fill="#fff" opacity="0.85" />
          </g>
        )}

        {kind === "metallic" && (
          <g transform={`rotate(${tilt} 200 200)`}>
            <rect x="120" y="96" width="200" height="240" fill={`url(#${uid}m)`} transform="rotate(8 220 210)" opacity="0.85" />
            <rect x="96" y="80" width="200" height="240" fill={`url(#${uid}m)`} />
            <path d="M96 80 L180 80 L96 190Z" fill="#fff" opacity="0.25" />
            <rect x="96" y="80" width="200" height="240" fill="none" stroke="#000" strokeOpacity="0.1" />
          </g>
        )}

        {kind === "labels" && (
          <g transform={`rotate(${tilt} 200 200)`}>
            <rect x="104" y="72" width="200" height="270" fill="#E9E4DC" transform="rotate(5 200 210)" />
            <rect x="100" y="64" width="200" height="270" fill={swatch && swatch !== "#FFFFFF" ? swatch : "#fff"} />
            {Array.from({ length: 6 }).map((_, r) =>
              [0, 1].map((col) => (
                <rect key={`${r}${col}`} x={112 + col * 92} y={78 + r * 42} width="84" height="34" rx="3" fill="none" stroke="#A7AD99" strokeDasharray="3 3" />
              )),
            )}
            <path d="M260 290 Q290 300 300 334 L300 290Z" fill="#F3EDE4" stroke="#000" strokeOpacity="0.08" />
          </g>
        )}
      </svg>
      {label && (
        <span className="absolute bottom-3 left-3 rounded-xs bg-white/80 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-tinta-soft backdrop-blur-sm">
          Imagen ilustrativa
        </span>
      )}
    </div>
  );
}
