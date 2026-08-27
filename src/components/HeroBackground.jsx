/**
 * Pure SVG/CSS "engineering blueprint" backdrop for the hero.
 * A drifting grid, connective circuit lines, and slow-pulsing
 * nodes — no canvas, no WebGL, just SVG elements animated via CSS.
 */
export default function HeroBackground() {
  return (
    <div className="hero__bg" aria-hidden="true">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0c0c0e" stopOpacity="0" />
            <stop offset="100%" stopColor="#0c0c0e" stopOpacity="1" />
          </linearGradient>
          <radialGradient id="glow" cx="70%" cy="28%" r="55%">
            <stop offset="0%" stopColor="#ff5a1f" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#ff5a1f" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="glow2" cx="18%" cy="70%" r="45%">
            <stop offset="0%" stopColor="#5fe3f0" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#5fe3f0" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="1440" height="900" fill="#0c0c0e" />
        <rect width="1440" height="900" fill="url(#glow)" />
        <rect width="1440" height="900" fill="url(#glow2)" />

        {/* base grid */}
        <g stroke="rgba(244,242,236,0.06)" strokeWidth="1">
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 120} y1="0" x2={i * 120} y2="900" />
          ))}
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 100} x2="1440" y2={i * 100} />
          ))}
        </g>

        {/* circuit-style connective paths */}
        <g fill="none" stroke="rgba(255,90,31,0.45)" strokeWidth="1.5" className="hero-circuit">
          <path d="M120 100 H480 V300 H840 V180 H1320" className="hero-circuit__line hero-circuit__line--1" />
          <path d="M0 500 H240 V620 H600 V500 H960 V700 H1440" className="hero-circuit__line hero-circuit__line--2" />
          <path d="M240 900 V740 H600 V820 H1080 V620" className="hero-circuit__line hero-circuit__line--3" stroke="rgba(95,227,240,0.35)" />
        </g>

        {/* nodes */}
        <g className="hero-nodes">
          {[
            [120, 100], [480, 100], [480, 300], [840, 300], [840, 180], [1320, 180],
            [240, 500], [240, 620], [600, 620], [960, 700], [1080, 620], [600, 820],
          ].map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r="3.5"
              fill={i % 3 === 0 ? '#ffb703' : '#ff5a1f'}
              className="hero-node"
              style={{ animationDelay: `${(i % 6) * 0.4}s` }}
            />
          ))}
        </g>

        {/* drifting particles */}
        <g className="hero-particles">
          {Array.from({ length: 18 }).map((_, i) => {
            const cx = (i * 83) % 1440;
            const cy = (i * 157) % 900;
            const r = 1 + (i % 3);
            return (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={r}
                fill="rgba(244,242,236,0.5)"
                className="hero-particle"
                style={{ animationDelay: `${i * 0.9}s`, animationDuration: `${9 + (i % 5)}s` }}
              />
            );
          })}
        </g>

        <rect width="1440" height="900" fill="url(#fade)" />
      </svg>
    </div>
  );
}
