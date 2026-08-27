/**
 * Abstract, non-literal impression of a campus skyline rendered as
 * flat geometric blocks with technical annotation marks — a nod to
 * architectural elevation drawings rather than a literal 3D render.
 */
export default function CampusArt() {
  return (
    <div className="campus__art" aria-hidden="true">
      <svg viewBox="0 0 560 460" fill="none">
        <line x1="0" y1="380" x2="560" y2="380" stroke="rgba(244,242,236,0.18)" strokeWidth="1" />

        {/* dimension ticks */}
        <g stroke="rgba(244,242,236,0.25)" strokeWidth="1">
          <line x1="20" y1="374" x2="20" y2="386" />
          <line x1="540" y1="374" x2="540" y2="386" />
          <line x1="20" y1="380" x2="540" y2="380" strokeDasharray="2 4" />
        </g>
        <text x="270" y="404" fill="rgba(244,242,236,0.35)" fontSize="10" fontFamily="'JetBrains Mono', monospace" textAnchor="middle" letterSpacing="1">
          MAIN BUILDING — EST. 1958
        </text>

        {/* main building block */}
        <rect x="150" y="180" width="130" height="200" fill="#141416" stroke="rgba(244,242,236,0.22)" />
        <g stroke="rgba(244,242,236,0.14)">
          {Array.from({ length: 6 }).map((_, r) =>
            Array.from({ length: 4 }).map((_, c) => (
              <rect
                key={`${r}-${c}`}
                x={162 + c * 27}
                y={196 + r * 28}
                width="16"
                height="18"
                fill={(r + c) % 5 === 0 ? 'rgba(255,183,3,0.55)' : 'rgba(244,242,236,0.05)'}
              />
            ))
          )}
        </g>
        {/* central tower / dome accent */}
        <path d="M195 180 L215 130 L235 180 Z" fill="#19191c" stroke="rgba(255,90,31,0.5)" />
        <circle cx="215" cy="126" r="3" fill="#ff5a1f" />

        {/* right block */}
        <rect x="300" y="230" width="90" height="150" fill="#141416" stroke="rgba(244,242,236,0.18)" />
        <g stroke="rgba(244,242,236,0.12)">
          {Array.from({ length: 5 }).map((_, r) =>
            Array.from({ length: 3 }).map((_, c) => (
              <rect
                key={`b-${r}-${c}`}
                x={310 + c * 27}
                y={242 + r * 26}
                width="16"
                height="16"
                fill={(r + c) % 4 === 0 ? 'rgba(95,227,240,0.35)' : 'rgba(244,242,236,0.04)'}
              />
            ))
          )}
        </g>

        {/* left low block */}
        <rect x="60" y="300" width="80" height="80" fill="#141416" stroke="rgba(244,242,236,0.16)" />

        {/* tree / foliage — simplified geometric */}
        <circle cx="420" cy="350" r="26" fill="rgba(255,183,3,0.08)" stroke="rgba(255,183,3,0.3)" />
        <line x1="420" y1="376" x2="420" y2="380" stroke="rgba(255,183,3,0.3)" />

        {/* annotation callouts */}
        <g stroke="rgba(244,242,236,0.3)" strokeWidth="1">
          <line x1="280" y1="200" x2="330" y2="160" />
          <circle cx="330" cy="160" r="2" fill="var(--orange, #ff5a1f)" />
        </g>
        <text x="336" y="163" fill="rgba(244,242,236,0.5)" fontSize="9" fontFamily="'JetBrains Mono', monospace" letterSpacing="0.5">
          CONVOCATION HALL
        </text>

        <g stroke="rgba(244,242,236,0.3)" strokeWidth="1">
          <line x1="390" y1="260" x2="440" y2="240" />
          <circle cx="440" cy="240" r="2" fill="#5fe3f0" />
        </g>
        <text x="446" y="243" fill="rgba(244,242,236,0.5)" fontSize="9" fontFamily="'JetBrains Mono', monospace" letterSpacing="0.5">
          ARENA GROUNDS
        </text>

        {/* orbit ring accent — abstract, not literal */}
        <ellipse cx="215" cy="150" rx="70" ry="16" stroke="rgba(255,90,31,0.25)" strokeDasharray="3 5" />
      </svg>
    </div>
  );
}
